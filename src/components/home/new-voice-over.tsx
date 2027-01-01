import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { FormatTile } from "@/components/format-tile";
import { Section } from "@/components/section";
import { FORMATS } from "@/lib/formats";

export function NewVoiceOver() {
  return (
    <Section title="New" flourish="voice-over">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        // Lets the cards scroll to the screen edges. The bottom padding fits their shadows.
        className="-mx-gutter"
        contentContainerClassName="gap-md px-gutter pb-xs"
      >
        {FORMATS.map(({ value, label, guide }) => (
          <Pressable
            key={value}
            role="button"
            onPress={() =>
              router.push({ pathname: "/plan", params: { format: value } })
            }
            className="w-[144px] gap-md rounded-md border-2 border-border bg-surface p-md shadow-hard-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            <FormatTile format={value} />
            <View className="gap-xs">
              <Text className="font-heading text-headline-sm text-on-surface">
                {label}
              </Text>
              <Text className="font-body-regular text-body-sm text-on-surface-variant">
                {/* The guide is written for the agent; its first sentence says what the format is. */}
                {guide.split(". ")[0]}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </Section>
  );
}
