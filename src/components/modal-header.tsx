import { router } from "expo-router";
import { XIcon } from "phosphor-react-native/src/icons/X";
import { useEffect } from "react";
import { BackHandler, Platform, Text, View } from "react-native";

import { IconButton } from "@/components/icon-button";

function close() {
  // On web this page can be opened directly, with nothing to go back to.
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

type ModalHeaderProps = {
  title: string;
  /** The end of the title, shown in italics. */
  flourish?: string;
  /** Keeps the page open, for example while it saves. */
  closeDisabled?: boolean;
};

/** The title bar of a modal page, with a button that closes it. */
export function ModalHeader({
  title,
  flourish,
  closeDisabled = false,
}: ModalHeaderProps) {
  // Android's back button closes the page too.
  useEffect(() => {
    if (!closeDisabled || Platform.OS !== "android") return;
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => true,
    );
    return () => subscription.remove();
  }, [closeDisabled]);

  return (
    <View className="border-b-2 border-border px-gutter py-md">
      <View className="w-full max-w-[600px] flex-row items-center justify-between gap-md self-center">
        <Text
          role="heading"
          className="flex-1 font-heading text-headline-lg text-on-surface"
        >
          {title}
          {flourish ? <Text className="font-flourish"> {flourish}</Text> : null}
        </Text>
        <IconButton
          icon={XIcon}
          accessibilityLabel="Close"
          onPress={close}
          disabled={closeDisabled}
        />
      </View>
    </View>
  );
}
