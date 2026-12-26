import { useSyncExternalStore } from "react";
import { Appearance } from "react-native";

function subscribe(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

const getScheme = () =>
  Appearance.getColorScheme() === "dark" ? "dark" : "light";

/** Like React Native's hook, but safe for server-rendered web, which starts as light. */
export function useColorScheme() {
  return useSyncExternalStore(subscribe, getScheme, () => "light" as const);
}
