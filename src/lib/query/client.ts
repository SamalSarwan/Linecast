import {
  focusManager,
  onlineManager,
  QueryClient,
} from "@tanstack/react-query";
import { addNetworkStateListener, getNetworkStateAsync } from "expo-network";
import { AppState, Platform } from "react-native";

// TanStack Query already listens for focus and connection changes in browsers.
if (Platform.OS !== "web") {
  // Coming back to the app refetches the stale queries on screen.
  focusManager.setEventListener((setFocused) => {
    const subscription = AppState.addEventListener("change", (state) =>
      setFocused(state === "active"),
    );
    return () => subscription.remove();
  });

  // Requests pause while offline and continue once the connection is back.
  onlineManager.setEventListener((setOnline) => {
    let hasChanged = false;
    const subscription = addNetworkStateListener(({ isConnected }) => {
      hasChanged = true;
      setOnline(isConnected ?? true);
    });

    // The listener only reports changes, so check whether the app opened offline.
    getNetworkStateAsync()
      .then(({ isConnected }) => {
        if (!hasChanged) setOnline(isConnected ?? true);
      })
      .catch((error) => console.warn("Couldn't read the network state", error));

    return () => subscription.remove();
  });
}

// Pausing offline and refetching on focus and reconnect are the defaults.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // How long data counts as fresh. At the default of 0, every return to the app refetches.
      staleTime: 30_000,
      retry: 1,
    },
  },
});
