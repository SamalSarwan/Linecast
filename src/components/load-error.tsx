import { Platform, Text, View } from "react-native";

import { TextButton } from "@/components/button";

/** Shown at the top of a pull-to-refresh screen when its data couldn't load. */
export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <View
      role="alert"
      className="rounded-md border-2 border-border bg-surface p-md shadow-hard-sm"
    >
      <Text className="text-center font-body text-body-md text-on-surface">
        {Platform.OS === "web"
          ? "Couldn't load."
          : "Couldn't load. Pull down to try again."}
      </Text>
      {/* Browsers have no pull to refresh. */}
      {Platform.OS === "web" ? (
        <TextButton onPress={onRetry}>Try again</TextButton>
      ) : null}
    </View>
  );
}
