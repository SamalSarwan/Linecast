import { useUser } from "@clerk/expo";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/keys";
import { getAudioUrl } from "@/lib/services/generations";

import { useSupabase } from "../use-supabase";

// A signed link to play a stored MP3; refreshed before its hour runs out
export function useAudioUrlQuery(path?: string | null) {
  const { user } = useUser();
  const supabase = useSupabase();

  return useQuery({
    queryKey: queryKeys.audioUrl(user?.id, path),
    queryFn: () => getAudioUrl(supabase, path!),
    enabled: !!user && !!path,
    staleTime: 50 * 60 * 1000,
  });
}
