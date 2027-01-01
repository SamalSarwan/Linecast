import { router } from "expo-router";
import { create } from "zustand";

type StudioState = {
  projectId: string | null;
  justOpened: boolean;
  setProjectId: (projectId: string | null) => void;
  markSeen: () => void;
};

export const useStudioStore = create<StudioState>()((set) => ({
  projectId: null,
  justOpened: false,
  setProjectId: (projectId) => set({ projectId, justOpened: !!projectId }),
  markSeen: () => set({ justOpened: false }),
}));

export function openProject(projectId: string) {
  useStudioStore.getState().setProjectId(projectId);
  // Also closes a modal on top of the tabs, where navigate would open a second set of tabs.
  router.dismissTo("/studio");
}
