import { useState } from "react";
import { Platform, Text, TextInput, View } from "react-native";

import { CODE_LENGTH } from "@/constants/auth";

type CodeInputProps = {
  value: string;
  error?: string;
  onChangeText: (code: string) => void;
};

/**
 * One box per digit, drawn under one invisible input, so pasting, autofill, deleting
 * and screen readers work as they do in a normal field.
 */
export function CodeInput({ value, error, onChangeText }: CodeInputProps) {
  const [focused, setFocused] = useState(false);
  const activeIndex = Math.min(value.length, CODE_LENGTH - 1);

  return (
    <View className="gap-sm">
      <Text className="font-label text-label-md uppercase text-on-surface">
        Code
      </Text>
      <View>
        <View
          aria-hidden
          importantForAccessibility="no-hide-descendants"
          className="flex-row gap-sm"
        >
          {Array.from({ length: CODE_LENGTH }, (_, index) => (
            <View
              key={index}
              className={`h-control-lg flex-1 items-center justify-center rounded-md border-2 bg-surface shadow-hard-sm ${focused && index === activeIndex ? "border-primary" : "border-border"}`}
            >
              <Text
                maxFontSizeMultiplier={1.3}
                className="font-heading text-headline-lg text-on-surface"
              >
                {value[index]}
              </Text>
            </View>
          ))}
        </View>
        {/* No maxLength: it would cut a pasted "123 456" before the space is removed. */}
        <TextInput
          accessibilityLabel={`${CODE_LENGTH}-digit code`}
          value={value}
          onChangeText={(text) =>
            onChangeText(text.replace(/\D/g, "").slice(0, CODE_LENGTH))
          }
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          inputMode="numeric"
          autoComplete="one-time-code"
          caretHidden
          selectionColor="transparent"
          underlineColorAndroid="transparent"
          className="absolute inset-0 bg-transparent p-0 text-transparent web:outline-none"
          // Tiny text on native keeps the hidden cursor at the end wherever you tap.
          // Mobile Safari zooms in on inputs below 16px.
          style={{ fontSize: Platform.OS === "web" ? 16 : 1 }}
        />
      </View>
      {error ? (
        <Text role="alert" className="font-body text-body-sm text-error">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
