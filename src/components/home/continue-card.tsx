import { Text, View } from "react-native";

import { Button } from "@/components/button";
import { FormatTile } from "@/components/format-tile";
import { Section } from "@/components/section";
import { findFormat } from "@/lib/formats";
import type { Tables } from "@/types/database";

type ContinueCardProps = {
  project: Pick<
    Tables<"projects">,
    "title" | "format" | "script" | "target_seconds"
  >;
};

export function ContinueCard({ project }: ContinueCardProps) {
  return (
    <Section title="Continue where you" flourish="left off">
      <View className="gap-lg rounded-lg border-2 border-border bg-surface p-card-padding shadow-hard">
        <View className="flex-row items-center gap-lg">
          <FormatTile format={project.format} />
          <View className="flex-1 gap-xs">
            <Text
              numberOfLines={1}
              className="font-heading text-headline-sm text-on-surface"
            >
              {project.title}
            </Text>
            <Text className="font-label text-label-sm uppercase text-on-surface-variant">
              {findFormat(project.format).label} · {project.target_seconds} sec
            </Text>
          </View>
        </View>
        <Text
          numberOfLines={2}
          className="font-flourish text-body-italic text-on-surface"
        >
          {project.script}
        </Text>
        <Button variant="secondary">Keep writing</Button>
      </View>
    </Section>
  );
}
