import { useUser } from "@clerk/expo";
import {
  onlineManager,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/keys";
import { createProject } from "@/lib/services/projects";
import type { NewProject } from "@/types/project";

import { useSupabase } from "../use-supabase";

const TIMEOUT_MS = 20_000;

export function useCreateProject() {
  const { user } = useUser();
  const supabase = useSupabase();
  const queryClient = useQueryClient();

  return useMutation({
    // Fail while offline instead of saving later, when the user may have left or tried again.
    networkMode: "always",
    mutationFn: async (project: NewProject) => {
      if (!onlineManager.isOnline()) {
        throw new Error("You're offline. Connect and try again.");
      }

      // The page can't be closed while this runs, so it mustn't hang.
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        return await createProject(
          supabase,
          user!.id,
          project,
          controller.signal,
        );
      } finally {
        clearTimeout(timer);
      }
    },
    // Not returned: the new project shouldn't wait for the lists to reload.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects(user?.id) });
    },
  });
}
