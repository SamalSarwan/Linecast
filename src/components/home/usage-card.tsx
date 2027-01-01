import { Text, View } from "react-native";

type UsageCardProps = {
  /** Leave out while loading, or when it could not load. */
  usage?: { used: number; limit: number; left: number };
};

/** Half-width: place it in a row. */
export function UsageCard({ usage }: UsageCardProps) {
  // An invented 0 would look like a real count.
  const { used, limit, left } = usage ?? {};
  const progress = usage ? Math.min(usage.used / usage.limit, 1) : 0;

  return (
    <View className="flex-1 justify-between gap-md rounded-lg border-2 border-border bg-surface p-card-padding shadow-hard">
      <Text className="font-label text-label-sm uppercase text-on-surface-variant">
        This month
      </Text>
      <View>
        <Text className="font-body text-body-md text-on-surface">
          <Text className="font-heading text-headline-lg">{used ?? "–"}</Text>
          {usage ? ` of ${limit}` : null}
        </Text>
        <Text className="font-body-regular text-body-sm text-on-surface-variant">
          voice-overs
        </Text>
      </View>
      <View className="gap-sm">
        <View
          accessible
          role="progressbar"
          accessibilityLabel="Voice-overs used this month"
          aria-valuemin={0}
          aria-valuemax={limit}
          aria-valuenow={usage ? Math.min(usage.used, usage.limit) : undefined}
          className="h-[6px] overflow-hidden rounded-full bg-muted"
        >
          <View
            className="h-full rounded-full bg-primary"
            style={{ width: `${progress * 100}%` }}
          />
        </View>
        <Text className="font-label text-label-sm uppercase text-on-surface-variant">
          {usage ? `${left} left` : "–"}
        </Text>
      </View>
    </View>
  );
}
