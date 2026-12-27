import { useUser } from "@clerk/expo";
import { useEffect, useState } from "react";

import { getErrorMessage } from "@/lib/error";

import { useSupabase } from "./use-supabase";

/**
 * Copies the signed-in Clerk user into the Supabase `users` table, and again when
 * their details change. Call it once, in a layout that only shows when signed in.
 *
 * Other tables point at `users`, so wait for `isSynced` before saving to them.
 */
export function useUserSync() {
  const { user } = useUser();
  const supabase = useSupabase();
  const [syncedId, setSyncedId] = useState<string>();
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);

  // Plain values, because Clerk replaces the user object even when nothing here changed.
  const id = user?.id;
  const email = user?.primaryEmailAddress?.emailAddress;
  const name = user?.fullName ?? null;
  const imageUrl = user?.imageUrl ?? null;

  useEffect(() => {
    // The email column is required. Everyone signs in by email, so it is only missing while loading.
    if (!id || !email) return;
    let isStale = false;

    const sync = async () => {
      // Supabase returns errors here instead of throwing, including network failures.
      const { error: syncError } = await supabase
        .from("users")
        .upsert(
          { clerk_id: id, email, name, image_url: imageUrl },
          { onConflict: "clerk_id" },
        );
      if (isStale) return;

      if (syncError) {
        // `details` is left out because it can contain the user's email.
        const { code, message, hint } = syncError;
        console.error("User sync failed", { code, message, hint });
        setError(getErrorMessage(syncError));
        return;
      }

      setError(undefined);
      setSyncedId(id);
    };

    sync();

    // Ignore a slow reply for a user who has since changed or signed out.
    return () => {
      isStale = true;
    };
  }, [supabase, id, email, name, imageUrl, attempt]);

  const retry = () => {
    setError(undefined);
    setAttempt((current) => current + 1);
  };

  return { isSynced: !!id && syncedId === id, error, retry };
}
