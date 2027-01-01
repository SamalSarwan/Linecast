import { PlayIcon } from "phosphor-react-native/src/icons/Play";
import { Text, View } from "react-native";

import { FormatTile } from "@/components/format-tile";
import { IconButton } from "@/components/icon-button";
import { Section } from "@/components/section";
import type { ProjectFormat } from "@/lib/formats";

export type RecentVoiceOver = {
  id: string;
  title: string;
  format: ProjectFormat;
  voice: string;
  seconds: number;
};

/** 75 -> "1:15" */
function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function Recents({ items }: { items: RecentVoiceOver[] }) {
  return (
    <Section title="Your" flourish="recents">
      <View className="gap-lg">
        {items.map(({ id, title, format, voice, seconds }) => (
          <View
            key={id}
            className="flex-row items-center gap-lg rounded-lg border-2 border-border bg-surface p-md shadow-hard"
          >
            <FormatTile format={format} />
            <View className="flex-1 gap-xs">
              <Text
                numberOfLines={1}
                className="font-heading text-headline-sm text-on-surface"
              >
                {title}
              </Text>
              <Text
                numberOfLines={1}
                className="font-body-regular text-body-sm text-on-surface-variant"
              >
                {voice} · {formatDuration(seconds)}
              </Text>
            </View>
            <IconButton
              icon={PlayIcon}
              weight="fill"
              accessibilityLabel={`Play ${title}`}
            />
          </View>
        ))}
      </View>
    </Section>
  );
}
