import { router } from "expo-router";
import { RefreshControl, ScrollView, View } from "react-native";

import { Fab } from "@/components/fab";
import { ContinueCard } from "@/components/home/continue-card";
import { Greeting } from "@/components/home/greeting";
import { HomeHeader } from "@/components/home/home-header";
import { NewVoiceOver } from "@/components/home/new-voice-over";
import { Recents, type RecentVoiceOver } from "@/components/home/recents";
import { UsageCard } from "@/components/home/usage-card";
import { YourVoiceCard } from "@/components/home/your-voice-card";
import { LoadError } from "@/components/load-error";
import { Section } from "@/components/section";
import { dark, light } from "@/constants/colors";
import { useUsageQuery } from "@/hooks/queries/use-usage-query";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRefresh } from "@/hooks/use-refresh";

// Sample content until these sections are connected to real data.

// Empty this list to see the "Clone your voice" state.
const SAMPLE_VOICES = [{ id: "1", name: "My voice" }];

const SAMPLE_PROJECT = {
  title: "Why the sky is blue",
  format: "EXPLAINER" as const,
  target_seconds: 60,
  script:
    "Sunlight looks white, but it's really every color at once. When it hits the air, blue scatters the most.",
};

const SAMPLE_RECENTS: RecentVoiceOver[] = [
  {
    id: "1",
    title: "Cold brew launch",
    format: "AD",
    voice: "Maya",
    seconds: 28,
  },
  {
    id: "2",
    title: "The lighthouse keeper",
    format: "STORY",
    voice: "Theo",
    seconds: 194,
  },
  {
    id: "3",
    title: "Monday money show",
    format: "PODCAST_INTRO",
    voice: "Maya and Theo",
    seconds: 41,
  },
];

export default function HomeScreen() {
  const colors = { light, dark }[useColorScheme()];
  const usage = useUsageQuery();
  // Add each new query on this screen here, so it refreshes and its errors show.
  const { isRefreshing, refresh, hasFailed } = useRefresh([usage]);

  return (
    <View className="flex-1 bg-background">
      <HomeHeader />
      {/* The bottom padding keeps the last item clear of the floating button. */}
      <ScrollView
        contentContainerClassName="px-gutter pb-[96px] pt-lg"
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
      >
        <View className="w-full max-w-[600px] gap-xl self-center">
          {hasFailed ? <LoadError onRetry={refresh} /> : null}
          <Greeting />
          <NewVoiceOver />
          <Section title="At a" flourish="glance">
            <View className="flex-row gap-lg">
              <UsageCard usage={usage.data} />
              <YourVoiceCard voices={SAMPLE_VOICES} />
            </View>
          </Section>
          <ContinueCard project={SAMPLE_PROJECT} />
          <Recents items={SAMPLE_RECENTS} />
        </View>
      </ScrollView>
      <Fab
        accessibilityLabel="New voice-over"
        onPress={() => router.push("/plan")}
      />
    </View>
  );
}
