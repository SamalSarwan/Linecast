import type { TablesInsert } from "@/types/database";
import type { TypedSupabaseClient } from "@/utils/supabase";

/** In UTC, so everyone's month resets at the same moment. */
function startOfMonthUtc() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
}

/** For display only: the server must check limits itself. */
export async function getVoiceOverCountThisMonth(
  supabase: TypedSupabaseClient,
  userId: string,
) {
  const { count, error } = await supabase
    .from("usage_events")
    .select("id", { count: "exact" })
    .eq("user_id", userId)
    .eq("kind", "TTS")
    .gte("created_at", startOfMonthUtc().toISOString())
    .limit(1);

  if (error) throw error;

  if (count === null) throw new Error("Usage count is missing");

  return count;
}

/** Call this from the server only, or users could change what gets logged. */
export async function logUsage(
  supabase: TypedSupabaseClient,
  userId: string,
  event: Pick<TablesInsert<"usage_events">, "kind" | "model"> & {
    cost_usd: number;
  },
) {
  const { error } = await supabase
    .from("usage_events")
    .insert({ user_id: userId, ...event });

  if (error) throw error;
}
