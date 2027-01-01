import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, TextButton } from "@/components/button";
import { ChipGroup } from "@/components/chip-group";
import { ModalHeader } from "@/components/modal-header";
import { TextField } from "@/components/text-field";
import { dark, light } from "@/constants/colors";
import { useCreateProject } from "@/hooks/mutation/use-create-project";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useUserSync } from "@/hooks/use-user-sync";
import { getErrorMessage } from "@/lib/error";
import { findFormat, FORMATS, type ProjectFormat } from "@/lib/formats";
import { openProject } from "@/store/studio-store";
import type { Project } from "@/types/project";

const LENGTHS = [15, 30, 60].map((seconds) => ({
  value: seconds,
  label: `${seconds}s`,
}));

const VOICES: { value: Project["speakers"]; label: string }[] = [
  { value: 1, label: "One voice" },
  { value: 2, label: "Two voices" },
];

type Example = {
  brief: string;
  format: ProjectFormat;
  seconds: number;
  speakers: Project["speakers"];
};

const EXAMPLES: Example[] = [
  {
    brief: "The history of the internet in 5 moments",
    format: "NARRATION",
    seconds: 60,
    speakers: 1,
  },
  {
    brief: "This week, why AI coding agents still need humans",
    format: "PODCAST_INTRO",
    seconds: 30,
    speakers: 2,
  },
  {
    brief: "A cold brew that's ready before you are",
    format: "AD",
    seconds: 15,
    speakers: 1,
  },
];

const MAX_TITLE_LENGTH = 60;

/** The first line of the idea, cut at a word when it's too long. */
function toTitle(brief: string) {
  const [line] = brief.split("\n");
  if (line.length <= MAX_TITLE_LENGTH) return line;
  return `${line.slice(0, MAX_TITLE_LENGTH).replace(/\s+\S*$/, "")}…`;
}

export default function PlanScreen() {
  const colors = { light, dark }[useColorScheme()];
  const params = useLocalSearchParams<{ format?: string }>();
  const createProject = useCreateProject();
  // A project can only be saved once the user is in the database.
  const sync = useUserSync();

  const [idea, setIdea] = useState("");
  const [ideaError, setIdeaError] = useState<string>();
  // Without a format, as from the plus button, this is Short.
  const [format, setFormat] = useState<ProjectFormat>(
    findFormat(params.format ?? "").value,
  );
  const [seconds, setSeconds] = useState(30);
  const [speakers, setSpeakers] = useState<Project["speakers"]>(1);

  const applyExample = (example: Example) => {
    setIdea(example.brief);
    setIdeaError(undefined);
    setFormat(example.format);
    setSeconds(example.seconds);
    setSpeakers(example.speakers);
  };

  const handleSubmit = () => {
    const brief = idea.trim();
    if (!brief) {
      setIdeaError("Tell us your idea first");
      return;
    }

    createProject.mutate(
      {
        title: toTitle(brief),
        brief,
        format,
        target_seconds: seconds,
        speakers,
      },
      // Closes this page and shows the project in Studio.
      { onSuccess: (project) => openProject(project.id) },
    );
  };

  // Shown next to the button, because the idea box can be scrolled out of view.
  const errorMessage = sync.hasFailed
    ? "Couldn't sync your account."
    : sync.isOffline
      ? "You're offline. Connect to start writing."
      : (ideaError ??
        (createProject.isError ? getErrorMessage(createProject.error) : null));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ModalHeader
        title="Plan a"
        flourish="voice-over"
        closeDisabled={createProject.isPending}
      />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="px-gutter py-xl"
        >
          <View className="w-full max-w-[600px] gap-xl self-center">
            <View className="gap-xs">
              <Text
                role="heading"
                className="font-heading text-display-md text-on-surface"
              >
                What should we <Text className="font-flourish">voice?</Text>
              </Text>
              <Text className="font-body text-body-md text-on-surface-variant">
                Linecast plans it and writes the script.
              </Text>
            </View>

            <TextField
              label="Your idea"
              value={idea}
              onChangeText={(text) => {
                setIdea(text);
                setIdeaError(undefined);
              }}
              placeholder="e.g. How noise-cancelling headphones work, for people who hate physics"
              multiline
              maxLength={1000}
            />
            <ChipGroup
              label="Format"
              options={FORMATS}
              value={format}
              onChange={setFormat}
            />
            <ChipGroup
              label="Length"
              options={LENGTHS}
              value={seconds}
              onChange={setSeconds}
            />
            <ChipGroup
              label="Voices"
              options={VOICES}
              value={speakers}
              onChange={setSpeakers}
            />

            <View className="gap-sm">
              <Text className="font-label text-label-md uppercase text-on-surface">
                Or try one
              </Text>
              {EXAMPLES.map((example) => (
                <Pressable
                  key={example.brief}
                  role="button"
                  onPress={() => applyExample(example)}
                  className="gap-xs rounded-md border-2 border-dashed border-border p-md active:bg-muted"
                >
                  <Text className="font-label text-label-sm uppercase text-on-surface-variant">
                    {findFormat(example.format).label} · {example.seconds}s
                  </Text>
                  <Text className="font-body text-body-md text-on-surface">
                    {example.brief}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>

        <View className="border-t-2 border-border px-gutter py-md">
          <View className="w-full max-w-[600px] gap-sm self-center">
            {errorMessage ? (
              <Text
                role="alert"
                className="text-center font-body text-body-sm text-error"
              >
                {errorMessage}
              </Text>
            ) : null}
            {sync.hasFailed ? (
              <TextButton onPress={sync.retry}>Retry</TextButton>
            ) : null}
            <Button
              onPress={handleSubmit}
              disabled={createProject.isPending || !sync.isSynced}
            >
              {createProject.isPending ? "Starting…" : "Start writing"}
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
