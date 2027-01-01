import type { Icon } from "phosphor-react-native";
// Imported one by one so the app doesn't bundle every Phosphor icon.
import { BookOpenIcon } from "phosphor-react-native/src/icons/BookOpen";
import { BroadcastIcon } from "phosphor-react-native/src/icons/Broadcast";
import { LightbulbIcon } from "phosphor-react-native/src/icons/Lightbulb";
import { LightningIcon } from "phosphor-react-native/src/icons/Lightning";
import { MegaphoneIcon } from "phosphor-react-native/src/icons/Megaphone";
import { SpeakerHighIcon } from "phosphor-react-native/src/icons/SpeakerHigh";
import { View } from "react-native";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import type { ProjectFormat } from "@/lib/formats";

type TileStyle = { icon: Icon; tile: string; iconColor: keyof typeof light };

const TILES: Record<ProjectFormat, TileStyle> = {
  SHORT: {
    icon: LightningIcon,
    tile: "bg-cat-coral",
    iconColor: "on-primary",
  },
  EXPLAINER: {
    icon: LightbulbIcon,
    tile: "bg-cat-blue",
    iconColor: "on-primary",
  },
  NARRATION: {
    icon: SpeakerHighIcon,
    tile: "bg-cat-green",
    iconColor: "on-accent",
  },
  STORY: { icon: BookOpenIcon, tile: "bg-cat-yellow", iconColor: "on-accent" },
  AD: { icon: MegaphoneIcon, tile: "bg-cat-pink", iconColor: "on-primary" },
  PODCAST_INTRO: {
    icon: BroadcastIcon,
    tile: "bg-secondary",
    iconColor: "on-secondary",
  },
};

/** The colored icon square for a project format. */
export function FormatTile({ format }: { format: ProjectFormat }) {
  const colors = { light, dark }[useColorScheme()];
  const { icon: Icon, tile, iconColor } = TILES[format];

  return (
    <View
      className={`size-control items-center justify-center rounded-md border-2 border-border ${tile}`}
    >
      <Icon size={24} weight="fill" color={colors[iconColor]} />
    </View>
  );
}
