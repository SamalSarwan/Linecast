import type { ReactNode } from "react";
import { Text, View } from "react-native";

type SectionProps = {
  title: string;
  /** The end of the title, shown in italics. */
  flourish: string;
  /** Small text across from the title, such as a count. */
  aside?: string;
  children: ReactNode;
};

export function Section({ title, flourish, aside, children }: SectionProps) {
  return (
    <View className="gap-md">
      <View className="flex-row items-baseline justify-between gap-md">
        <Text
          role="heading"
          className="shrink font-heading text-headline-md text-on-surface"
        >
          {title} <Text className="font-flourish">{flourish}</Text>
        </Text>
        {aside ? (
          <Text className="font-body-regular text-body-sm text-on-surface-variant">
            {aside}
          </Text>
        ) : null}
      </View>
      {children}
    </View>
  );
}
