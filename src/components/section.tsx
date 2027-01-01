import type { ReactNode } from "react";
import { Text, View } from "react-native";

type SectionProps = {
  title: string;
  /** The end of the title, shown in italics. */
  flourish: string;
  children: ReactNode;
};

export function Section({ title, flourish, children }: SectionProps) {
  return (
    <View className="gap-md">
      <Text
        role="heading"
        className="font-heading text-headline-md text-on-surface"
      >
        {title} <Text className="font-flourish">{flourish}</Text>
      </Text>
      {children}
    </View>
  );
}
