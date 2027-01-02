import { Image } from "expo-image";
import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { light } from "@/constants/colors";

type VoicePhotoProps = {
  name: string;
  /** A bundled photo. Without one, this shows the name's first letter. */
  photo?: number;
  /** Behind the letter. */
  color?: string | null;
};

/** Fills its parent. */
function VoicePhoto({ name, photo, color }: VoicePhotoProps) {
  if (photo) {
    return (
      <Image
        source={photo}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
        accessible={false}
      />
    );
  }
  return (
    <View
      className="size-full items-center justify-center"
      style={{ backgroundColor: color ?? light["cat-pink"] }}
    >
      <Text
        maxFontSizeMultiplier={1.3}
        className="font-heading text-headline-lg text-on-primary"
      >
        {name.charAt(0).toUpperCase()}
      </Text>
    </View>
  );
}

type VoiceProps = VoicePhotoProps & {
  detail: string;
  /** A short label, such as "Pro". */
  badge?: string;
  /** The play button. */
  children?: ReactNode;
};

/** A large photo card. Place it in a horizontal list. */
export function VoiceCard({
  name,
  detail,
  photo,
  color,
  badge,
  children,
}: VoiceProps) {
  return (
    <View className="w-[176px] rounded-lg border-2 border-border bg-surface shadow-hard">
      <View className="h-[150px] overflow-hidden rounded-t-[14px]">
        <VoicePhoto name={name} photo={photo} color={color} />
      </View>
      <View
        className="gap-xs rounded-b-[14px] border-t-2 border-border p-md"
        style={{ backgroundColor: color ?? light.secondary }}
      >
        <Text
          numberOfLines={1}
          className="font-heading text-headline-sm text-on-primary"
        >
          {name}
        </Text>
        <Text
          numberOfLines={1}
          className="font-body text-body-sm text-on-primary"
        >
          {detail}
        </Text>
      </View>
      <View
        className="absolute inset-x-0 top-0 flex-row items-start justify-between p-sm"
        style={{ pointerEvents: "box-none" }}
      >
        {badge ? <Badge>{badge}</Badge> : <View />}
        {children}
      </View>
    </View>
  );
}

/** One line of a grouped list. `divider` draws a line above it, for every row but the first. */
export function VoiceRow({
  name,
  detail,
  photo,
  color,
  badge,
  error,
  divider = false,
  children,
}: VoiceProps & { error?: string; divider?: boolean }) {
  return (
    <View
      className={`gap-sm p-md ${divider ? "border-t-2 border-border" : ""}`}
    >
      <View className="flex-row items-center gap-md">
        <View className="size-control-lg overflow-hidden rounded-md border-2 border-border">
          <VoicePhoto name={name} photo={photo} color={color} />
        </View>
        <View className="flex-1 gap-xs">
          <View className="flex-row items-center gap-sm">
            <Text
              numberOfLines={1}
              className="shrink font-heading text-headline-sm text-on-surface"
            >
              {name}
            </Text>
            {badge ? <Badge>{badge}</Badge> : null}
          </View>
          <Text className="font-body-regular text-body-sm text-on-surface-variant">
            {detail}
          </Text>
        </View>
        {children}
      </View>
      {error ? (
        <Text role="alert" className="font-body text-body-sm text-error">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export function Badge({ children }: { children: string }) {
  return (
    <View className="rounded-full border-2 border-border bg-surface px-sm py-[2px]">
      <Text className="font-label text-label-sm uppercase text-on-surface">
        {children}
      </Text>
    </View>
  );
}
