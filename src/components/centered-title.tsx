import { Text, View } from "react-native";

export function CenteredTitle({ children }: { children: string }) {
  return (
    <View className="flex-1 items-center justify-center bg-background px-gutter">
      <Text className="font-heading text-display-md text-on-surface">
        {children}
      </Text>
    </View>
  );
}
