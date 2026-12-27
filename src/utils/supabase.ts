import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/database";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY!;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to the .env file",
  );
}

/** Use this instead of `SupabaseClient`, which knows nothing about our tables. */
export type TypedSupabaseClient = SupabaseClient<Database>;

// Sends the Clerk session token with every request, so RLS can read the user id from auth.jwt()->>'sub'.
// Clerk owns sign-in, so `supabase.auth` can't be used.
export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>,
) {
  return createClient<Database>(supabaseUrl, supabaseKey, {
    async accessToken() {
      return getToken();
    },
  });
}
