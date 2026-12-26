import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-gutter">
      <View className="rounded-lg border-2 border-border bg-surface p-card-padding shadow-hard">
        <Text className="font-heading text-display-md text-on-surface">
          Welcome to <Text className="font-flourish">Linecast</Text>
        </Text>
        <Text className="mt-sm font-body text-body-md text-on-surface-variant">
          Edit src/app/index.tsx to get started.
        </Text>
      </View>
    </View>
  );
}
