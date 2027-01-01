import type { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";

/** Pull-to-refresh for a screen. Pass every query that the screen shows. */
export function useRefresh(
  queries: Pick<UseQueryResult, "isError" | "fetchStatus" | "refetch">[],
) {
  const [isRefetching, setIsRefetching] = useState(false);

  const refresh = async () => {
    setIsRefetching(true);
    // Never throws, but a query that goes offline only finishes once it's back online.
    await Promise.all(queries.map(({ refetch }) => refetch()));
    setIsRefetching(false);
  };

  // A paused query is waiting for a connection, so it has no error to show.
  const isPaused = queries.some(({ fetchStatus }) => fetchStatus === "paused");
  const isRefreshing = isRefetching && !isPaused;
  const hasFailed = isPaused || queries.some(({ isError }) => isError);

  return { isRefreshing, refresh, hasFailed: hasFailed && !isRefreshing };
}
