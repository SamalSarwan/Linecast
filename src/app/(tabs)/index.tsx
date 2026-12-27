import { useClerk } from "@clerk/expo";
import { useState } from "react";
import { Text, View } from "react-native";

import { TextButton } from "@/components/button";
import { CenteredTitle } from "@/components/centered-title";
import { getErrorMessage } from "@/lib/error";

export default function HomeScreen() {
  const { signOut } = useClerk();
  const [error, setError] = useState<string>();

  const handleSignOut = async () => {
    setError(undefined);
    try {
      // The root layout then swaps the tabs for the sign-in screen.
      await signOut();
    } catch (signOutError) {
      setError(getErrorMessage(signOutError));
    }
  };

  return (
    <View className="flex-1 bg-background">
      <CenteredTitle>Home</CenteredTitle>
      <View className="px-gutter pb-xl">
        {error ? (
          <Text
            role="alert"
            className="text-center font-body text-body-sm text-error"
          >
            {error}
          </Text>
        ) : null}
        <TextButton onPress={handleSignOut}>Sign out</TextButton>
      </View>
    </View>
  );
}
