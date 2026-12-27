import { useUser } from "@clerk/expo";
import { useQuery } from "@tanstack/react-query";

import { usePlan } from "@/hooks/use-plan";
import { useSupabase } from "@/hooks/use-supabase";
import { queryKeys } from "@/lib/query/keys";
import { getVoiceOverCountThisMonth } from "@/lib/services/usage";

// This month's voice-overs against the plan's monthly limit
export function useUsageQuery() {
  const { user } = useUser();
  const supabase = useSupabase();
  const limit = usePlan().limits.monthlyVoiceOvers;

  return useQuery({
    queryKey: queryKeys.usageVoiceOvers(user?.id),
    queryFn: () => getVoiceOverCountThisMonth(supabase, user!.id),
    enabled: !!user,
    select: (used) => ({ used, limit, left: Math.max(limit - used, 0) }),
  });
}
