import { Pressable, Text, View } from "react-native";

type ChipGroupProps<T> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** A labelled row of chips where exactly one is selected. */
export function ChipGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: ChipGroupProps<T>) {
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
        {options.map((option) => {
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
        })}
      </View>
    </View>
  );
}
