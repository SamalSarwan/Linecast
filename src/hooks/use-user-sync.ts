import { useUser } from "@clerk/expo";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/keys";

import { useSupabase } from "./use-supabase";

/**
 * Copies the signed-in Clerk user into the Supabase `users` table, and again when
 * their details change. Every screen that calls this shares the same sync.
 *
 * Other tables point at `users`, so wait for `isSynced` before saving to them.
 */
export function useUserSync() {
  const { user } = useUser();
  const supabase = useSupabase();

  const id = user?.id;
  const email = user?.primaryEmailAddress?.emailAddress;
  const name = user?.fullName ?? null;
  const imageUrl = user?.imageUrl ?? null;

  // A query, though it saves: that shares it between screens and waits while offline.
  const { isSuccess, isError, isPaused, refetch } = useQuery({
    // The details are part of the key, so changing one syncs again.
    queryKey: [...queryKeys.userSync(id), email, name, imageUrl],
    queryFn: async () => {
      // Supabase returns errors here instead of throwing, including network failures.
      const { error } = await supabase
        .from("users")
        .upsert(
          { clerk_id: id!, email: email!, name, image_url: imageUrl },
          { onConflict: "clerk_id" },
        );
      if (error) {
        // `details` is left out because it can contain the user's email.
        const { code, message, hint } = error;
        console.error("User sync failed", { code, message, hint });
        throw error;
      }
      return true;
    },
    // The email column is required. Everyone signs in by email, so it is only missing while loading.
    enabled: !!id && !!email,
    staleTime: Infinity,
    // Forget old details at once, so changing them back syncs again.
    gcTime: 0,
  });

  return {
    isSynced: isSuccess,
    hasFailed: isError,
    isOffline: isPaused,
    retry: () => refetch(),
  };
}
