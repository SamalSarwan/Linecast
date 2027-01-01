import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColorScheme } from "@/hooks/use-color-scheme";

const LOGOS = {
  light: require("@/assets/images/splash-icon.png"),
  dark: require("@/assets/images/splash-icon-dark.png"),
};

/** Opens settings. */
function ProfileButton() {
  const { user } = useUser();
  const initial = (
    user?.firstName?.[0] ??
    user?.primaryEmailAddress?.emailAddress[0] ??
    "?"
  ).toUpperCase();

  return (
    <Pressable
      role="button"
      accessibilityLabel="Settings"
      onPress={() => router.push("/settings")}
      className="size-[48px] items-center justify-center rounded-full border-2 border-border bg-primary shadow-hard-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
    >
      {user?.hasImage ? (
        <Image
          source={user.imageUrl}
          style={{ width: 44, height: 44, borderRadius: 22 }}
          contentFit="cover"
        />
      ) : (
        <Text
          maxFontSizeMultiplier={1.3}
          className="font-heading text-headline-sm text-on-primary"
        >
          {initial}
        </Text>
      )}
    </Pressable>
  );
}

export function HomeHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b-2 border-border bg-background px-gutter pb-md"
      style={{ paddingTop: insets.top + 12 }}
    >
      <View className="w-full max-w-[600px] flex-row items-center justify-between self-center">
        <View className="flex-row items-center gap-sm">
          <Image
            source={LOGOS[useColorScheme()]}
            style={{ width: 40, height: 40 }}
            contentFit="contain"
            accessible={false}
          />
          <Text className="font-heading text-headline-lg text-on-surface">
            Linecast
          </Text>
        </View>
        <ProfileButton />
      </View>
    </View>
  );
}
