import { format } from "date-fns";
import { useIsFocused } from "expo-router";
import { PauseIcon } from "phosphor-react-native/src/icons/Pause";
import { PlayIcon } from "phosphor-react-native/src/icons/Play";
import { PlusIcon } from "phosphor-react-native/src/icons/Plus";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ChipGroup } from "@/components/chip-group";
import { IconButton } from "@/components/icon-button";
import { LoadError } from "@/components/load-error";
import { Section } from "@/components/section";
import { Badge, VoiceCard, VoiceRow } from "@/components/voice-row";
import { dark, light } from "@/constants/colors";
import { useVoicesQuery } from "@/hooks/queries/use-voices-query";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { usePlan } from "@/hooks/use-plan";
import { useRefresh } from "@/hooks/use-refresh";
import { useUpgrade } from "@/hooks/use-upgrade";
import { useVoicePreview } from "@/hooks/use-voice-preview";
import { getErrorMessage } from "@/lib/error";
import { type Accent, ACCENTS, LIBRARY_VOICES } from "@/lib/voices";

const ACCENT_FILTERS: { value: Accent | "All"; label: string }[] = [
  { value: "All", label: "All" },
  ...ACCENTS.map((accent) => ({ value: accent, label: accent })),
];

const FREE_VOICES = LIBRARY_VOICES.filter(({ free }) => free);

export default function VoicesScreen() {
  const colors = { light, dark }[useColorScheme()];
  const insets = useSafeAreaInsets();
  const voices = useVoicesQuery();
  const { isRefreshing, refresh, hasFailed } = useRefresh([voices]);
  const { pro, limits } = usePlan();
  const upgrade = useUpgrade();

  const [accent, setAccent] = useState<Accent | "All">("All");
  const { toggle, pause, playingId, loadingId } = useVoicePreview();
  const [previewError, setPreviewError] = useState<{
    id: string;
    message: string;
  }>();

  // Tabs stay open in the background, so stop the sound when leaving this one.
  const isFocused = useIsFocused();
  useEffect(() => {
    if (!isFocused) pause();
  }, [isFocused, pause]);

  const playPreview = async (id: string) => {
    setPreviewError(undefined);
    try {
      await toggle(id);
    } catch (error) {
      setPreviewError({ id, message: getErrorMessage(error) });
    }
  };

  const cloned = voices.data;
  const newest = cloned?.[0];
  const atCloneLimit = !!cloned && cloned.length >= limits.clonedVoices;
  const cloneDisabled = !cloned || upgrade.isPending;

  const handleClone = () => {
    if (atCloneLimit) upgrade.mutate({});
    // TODO: open the voice cloning page here once it exists.
  };

  const previewButton = ({ id, name }: { id: string; name: string }) =>
    loadingId === id ? (
      <View
        accessible
        accessibilityLabel={`Loading ${name}`}
        className="size-control items-center justify-center rounded-md border-2 border-border bg-surface"
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    ) : (
      <IconButton
        icon={playingId === id ? PauseIcon : PlayIcon}
        weight="fill"
        accessibilityLabel={`${playingId === id ? "Pause" : "Play"} ${name}`}
        onPress={() => playPreview(id)}
      />
    );

  return (
    <View className="flex-1 bg-background">
      <View
        className="border-b-2 border-border px-gutter pb-md"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="w-full max-w-[600px] flex-row items-center justify-between gap-md self-center">
          <Text
            role="heading"
            className="shrink font-heading text-display-md text-on-surface"
          >
            Pick a <Text className="font-flourish">voice</Text>
          </Text>
          <Button
            accessibilityLabel="Clone a voice"
            disabled={cloneDisabled}
            onPress={handleClone}
          >
            + Clone
          </Button>
        </View>
      </View>

      <ScrollView
        contentContainerClassName="px-gutter py-lg"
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

          <View className="gap-md">
            <Text className="font-body text-body-md text-on-surface-variant">
              Tap play to hear each voice
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              // Lets the cards scroll to the screen edges. The bottom padding fits their shadows.
              className="-mx-gutter"
              contentContainerClassName="gap-lg px-gutter pb-xs"
            >
              {newest ? (
                <VoiceCard
                  name={newest.name}
                  detail="Cloned voice"
                  color={newest.color}
                  badge="Yours"
                >
                  {previewButton(newest)}
                </VoiceCard>
              ) : null}
              {FREE_VOICES.map((voice) => (
                <VoiceCard
                  key={voice.id}
                  name={voice.name}
                  detail={voice.style}
                  photo={voice.photo}
                  color={voice.color}
                  badge="Library"
                >
                  {previewButton(voice)}
                </VoiceCard>
              ))}
            </ScrollView>
            {/* The lists below show this too, but they can be off screen. */}
            {previewError &&
            [newest, ...FREE_VOICES].some(
              (voice) => voice?.id === previewError.id,
            ) ? (
              <Text role="alert" className="font-body text-body-sm text-error">
                {previewError.message}
              </Text>
            ) : null}
          </View>

          <Section
            title="Your"
            flourish="voices"
            aside={
              cloned &&
              (limits.clonedVoices === Infinity
                ? `${cloned.length} cloned`
                : `${cloned.length} of ${limits.clonedVoices}`)
            }
          >
            <View className="rounded-lg border-2 border-border bg-surface shadow-hard">
              {cloned?.map(({ id, name, color, created_at }, index) => (
                <VoiceRow
                  key={id}
                  name={name}
                  detail={
                    created_at
                      ? `Cloned · ${format(new Date(created_at), "d MMM")}`
                      : "Cloned"
                  }
                  color={color}
                  error={
                    previewError?.id === id ? previewError.message : undefined
                  }
                  divider={index > 0}
                >
                  {previewButton({ id, name })}
                </VoiceRow>
              ))}
              <Pressable
                role="button"
                disabled={cloneDisabled}
                onPress={handleClone}
                className={`flex-row items-center gap-md rounded-b-[14px] p-md active:bg-muted ${cloned?.length ? "border-t-2 border-border" : "rounded-t-[14px]"} ${cloneDisabled ? "opacity-50" : ""}`}
              >
                <View className="size-control-lg items-center justify-center rounded-md border-2 border-dashed border-border">
                  <PlusIcon
                    size={24}
                    weight="bold"
                    color={colors["on-surface"]}
                  />
                </View>
                <Text className="flex-1 font-heading text-headline-sm text-on-surface">
                  {cloned?.length ? "Clone another voice" : "Clone your voice"}
                </Text>
                {atCloneLimit && !pro ? <Badge>Pro</Badge> : null}
              </Pressable>
            </View>
          </Section>

          <Section
            title="Library"
            flourish="voices"
            aside={
              pro
                ? `${LIBRARY_VOICES.length} voices`
                : `${FREE_VOICES.length} free · ${LIBRARY_VOICES.length - FREE_VOICES.length} with Pro`
            }
          >
            <ChipGroup
              label="Accent"
              options={ACCENT_FILTERS}
              value={accent}
              onChange={setAccent}
              scrollable
            />
            <View className="rounded-lg border-2 border-border bg-surface shadow-hard">
              {LIBRARY_VOICES.filter(
                (voice) => accent === "All" || voice.accent === accent,
              ).map((voice, index) => (
                <VoiceRow
                  key={voice.id}
                  name={voice.name}
                  detail={`${voice.style} · ${voice.accent} ${voice.gender.toLowerCase()}`}
                  photo={voice.photo}
                  badge={voice.free || pro ? undefined : "Pro"}
                  error={
                    previewError?.id === voice.id
                      ? previewError.message
                      : undefined
                  }
                  divider={index > 0}
                >
                  {previewButton(voice)}
                </VoiceRow>
              ))}
            </View>
            {pro ? null : (
              <Button
                variant="secondary"
                disabled={upgrade.isPending}
                onPress={() => upgrade.mutate({})}
              >
                Unlock every voice
              </Button>
            )}
          </Section>
        </View>
      </ScrollView>
    </View>
  );
}
