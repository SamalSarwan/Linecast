import { MicrophoneIcon } from "phosphor-react-native/src/icons/Microphone";
import { PlusIcon } from "phosphor-react-native/src/icons/Plus";
import { Pressable, Text, View } from "react-native";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import type { Tables } from "@/types/database";

type YourVoiceCardProps = {
  /** The user's cloned voices, newest first. */
  voices: Pick<Tables<"voices">, "id" | "name">[];
};

/** Shows the newest cloned voice, or invites the user to add one. Half-width: place it in a row. */
export function YourVoiceCard({ voices }: YourVoiceCardProps) {
  const colors = { light, dark }[useColorScheme()];
  const [voice] = voices;
  const others = voices.length - 1;

  return (
    <Pressable
      role="button"
      className="flex-1 justify-between gap-md rounded-lg border-2 border-border bg-surface p-card-padding shadow-hard active:translate-x-[1px] active:translate-y-[1px] active:shadow-hard-sm"
    >
      <Text className="font-label text-label-sm uppercase text-on-surface-variant">
        Your voice
      </Text>
      <View
        className={`size-control items-center justify-center rounded-md border-2 border-border ${voice ? "bg-cat-pink" : "bg-muted"}`}
      >
        {voice ? (
          <MicrophoneIcon
            size={24}
            weight="fill"
            color={colors["on-primary"]}
          />
        ) : (
          <PlusIcon size={24} weight="bold" color={colors["on-surface"]} />
        )}
      </View>
      <View className="gap-xs">
        <Text
          numberOfLines={voice ? 1 : undefined}
          className="font-body text-body-md text-on-surface"
        >
          {voice ? voice.name : "Clone your voice"}
        </Text>
        <Text className="font-body-regular text-body-sm text-on-surface-variant">
          {!voice
            ? "Record a short sample"
            : others > 0
              ? `and ${others} more`
              : "Ready to use"}
        </Text>
      </View>
    </Pressable>
  );
}
