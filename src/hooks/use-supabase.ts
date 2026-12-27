import { useAuth } from "@clerk/expo";
import { useMemo } from "react";

import { createClerkSupabaseClient } from "@/utils/supabase";

/** A Supabase client that sends requests as the signed-in Clerk user. */
export function useSupabase() {
  const { getToken } = useAuth();

  return useMemo(() => createClerkSupabaseClient(getToken), [getToken]);
}
