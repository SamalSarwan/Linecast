import { Image } from "expo-image";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

const LOGOS = {
  light: require("@/assets/images/splash-icon.png"),
  dark: require("@/assets/images/splash-icon-dark.png"),
};

type AuthScreenProps = {
  title: string;
  /** The end of the title, shown in italics. */
  flourish: string;
  children: ReactNode;
};

export function AuthScreen({ title, flourish, children }: AuthScreenProps) {
  const colorScheme = useColorScheme();
  const colors = { light, dark }[colorScheme];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="grow justify-center px-gutter py-2xl"
        >
          <View className="w-full max-w-[400px] gap-section-gap self-center">
            <View className="items-center gap-lg">
              <Image
                source={LOGOS[colorScheme]}
                style={{ width: 112, height: 112 }}
                contentFit="contain"
                accessibilityLabel="Linecast logo"
              />
              <Text
                role="heading"
                className="text-center font-heading text-display-md text-on-surface"
              >
                {title} <Text className="font-flourish">{flourish}</Text>
              </Text>
            </View>

            <View className="gap-lg">{children}</View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
