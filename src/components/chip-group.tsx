import { Pressable, ScrollView, Text, View } from "react-native";

type ChipGroupProps<T> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** One row that scrolls to the screen edges, without the visible label. */
  scrollable?: boolean;
};

/** A labelled row of chips where exactly one is selected. */
export function ChipGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  scrollable = false,
}: ChipGroupProps<T>) {
  const chips = options.map((option) => {
    const isSelected = option.value === value;
    return (
      <Pressable
        key={option.value}
        role="radio"
        aria-checked={isSelected}
        onPress={() => onChange(option.value)}
        className={`min-h-[44px] items-center justify-center rounded-full border-2 border-border px-lg shadow-hard-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${isSelected ? "bg-secondary" : "bg-surface"}`}
      >
        <Text
          className={`font-label text-label-md uppercase ${isSelected ? "text-on-secondary" : "text-on-surface"}`}
        >
          {option.label}
        </Text>
      </Pressable>
    );
  });

  if (scrollable) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        role="radiogroup"
        accessibilityLabel={label}
        // The bottom padding fits the chips' shadows.
        className="-mx-gutter"
        contentContainerClassName="gap-sm px-gutter pb-xs"
      >
        {chips}
      </ScrollView>
    );
  }

  return (
    <View className="gap-sm">
      <Text className="font-label text-label-md uppercase text-on-surface">
        {label}
      </Text>
      <View
        role="radiogroup"
        accessibilityLabel={label}
        className="flex-row flex-wrap gap-sm"
      >
        {chips}
      </View>
    </View>
  );
}
