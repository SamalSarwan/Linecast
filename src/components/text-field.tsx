import { Text, TextInput, type TextInputProps, View } from "react-native";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

type TextFieldProps = Omit<TextInputProps, "className"> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...props }: TextFieldProps) {
  const colors = { light, dark }[useColorScheme()];

  return (
    <View className="gap-sm">
      <Text className="font-label text-label-md uppercase text-on-surface">
        {label}
      </Text>
      {/* No line height here: iOS misaligns single-line inputs that have one. */}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors["on-surface-variant"]}
        selectionColor={colors.primary}
        textAlignVertical={props.multiline ? "top" : undefined}
        {...props}
        className={`${props.multiline ? "min-h-[120px] py-md" : "h-control"} rounded-md border-2 border-border bg-surface px-lg font-body text-[14px] tracking-[0px] text-on-surface shadow-hard-sm web:focus:outline-none web:focus:ring-2 web:focus:ring-primary`}
      />
      {error ? (
        <Text role="alert" className="font-body text-body-sm text-error">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
