import { Tabs } from "expo-router";
import type { Icon } from "phosphor-react-native";
// Imported one by one so the app doesn't bundle every Phosphor icon.
import { BooksIcon } from "phosphor-react-native/src/icons/Books";
import { HouseIcon } from "phosphor-react-native/src/icons/House";
import { MicrophoneStageIcon } from "phosphor-react-native/src/icons/MicrophoneStage";
import { WaveformIcon } from "phosphor-react-native/src/icons/Waveform";
import { Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TextButton } from "@/components/button";
import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useUserSync } from "@/hooks/use-user-sync";

const TABS = [
  { name: "index", title: "Home", icon: HouseIcon },
  { name: "studio", title: "Studio", icon: MicrophoneStageIcon },
  { name: "voices", title: "Voices", icon: WaveformIcon },
  { name: "library", title: "Library", icon: BooksIcon },
];

function TabIcon({ icon: Icon, focused }: { icon: Icon; focused: boolean }) {
  const colors = { light, dark }[useColorScheme()];
  return (
    <View
      className={`size-control items-center justify-center rounded-md ${focused ? "bg-secondary shadow-hard-sm" : ""}`}
    >
      <Icon
        size={24}
        weight={focused ? "fill" : "regular"}
        color={colors[focused ? "on-secondary" : "on-surface-variant"]}
      />
    </View>
  );
}

function TabLabel({ title, focused }: { title: string; focused: boolean }) {
  return (
    <Text
      numberOfLines={1}
      maxFontSizeMultiplier={1.3} // the tab bar has a fixed height
      className={`mt-xs font-label text-tab-label uppercase ${focused ? "text-on-surface" : "text-on-surface-variant"}`}
    >
      {title}
    </Text>
  );
}

function SyncErrorBar({ onRetry }: { onRetry: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="absolute inset-x-0 px-gutter"
      style={{ top: insets.top + 8, pointerEvents: "box-none" }}
    >
      <View
        role="alert"
        className="w-full max-w-[400px] flex-row items-center gap-md self-center rounded-md border-2 border-border bg-surface px-lg shadow-hard-sm"
      >
        <Text className="flex-1 py-md font-body text-body-md text-on-surface">
          Couldn&apos;t sync your account.
        </Text>
        <TextButton onPress={onRetry}>Retry</TextButton>
      </View>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { hasFailed, retry } = useUserSync();
  return (
    <View className="flex-1">
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarLabelPosition: "below-icon",
          tabBarIconStyle: { width: 44, height: 44 },
          tabBarStyle: {
            height: 80 + insets.bottom,
            paddingTop: 4,
            borderTopWidth: 2,
            elevation: 0,
          },
        }}
      >
        {TABS.map(({ name, title, icon }, index) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title,
              // Expo Router only adds this on iOS when the label is plain text.
              tabBarAccessibilityLabel:
                Platform.OS === "ios"
                  ? `${title}, tab, ${index + 1} of ${TABS.length}`
                  : undefined,
              tabBarIcon: ({ focused }) => (
                <TabIcon icon={icon} focused={focused} />
              ),
              tabBarLabel: ({ focused }) => (
                <TabLabel title={title} focused={focused} />
              ),
            }}
          />
        ))}
      </Tabs>
      {hasFailed ? <SyncErrorBar onRetry={retry} /> : null}
    </View>
  );
}
