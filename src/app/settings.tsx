import { useClerk, useUser } from "@clerk/expo";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Platform, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ModalHeader } from "@/components/modal-header";
import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { usePlan } from "@/hooks/use-plan";
import { useUpgrade } from "@/hooks/use-upgrade";
import { getErrorMessage } from "@/lib/error";

export default function SettingsScreen() {
  const { signOut } = useClerk();
  const { user } = useUser();
  const { pro } = usePlan();
  const upgrade = useUpgrade();
  const colors = { light, dark }[useColorScheme()];
  const [error, setError] = useState<string>();

  const handleSignOut = async () => {
    setError(undefined);
    try {
      // The root layout then swaps this and the tabs for the sign-in screen.
      await signOut();
    } catch (signOutError) {
      setError(getErrorMessage(signOutError));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* On iOS the page behind the modal turns dark. */}
      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
      <ModalHeader title="Settings" />
      <ScrollView contentContainerClassName="px-gutter py-xl">
        <View className="w-full max-w-[600px] gap-xl self-center">
          <View className="gap-xs rounded-lg border-2 border-border bg-surface p-card-padding shadow-hard">
            <Text className="font-label text-label-sm uppercase text-on-surface-variant">
              Signed in as
            </Text>
            {user?.fullName ? (
              <Text className="font-heading text-headline-sm text-on-surface">
                {user.fullName}
              </Text>
            ) : null}
            <Text className="font-body text-body-md text-on-surface">
              {user?.primaryEmailAddress?.emailAddress}
            </Text>
          </View>
          <View className="gap-md">
            <Button
              variant={pro ? "secondary" : "primary"}
              disabled={upgrade.isPending}
              onPress={() => upgrade.mutate({ manage: pro })}
            >
              {pro ? "Manage subscription" : "Upgrade to Pro"}
            </Button>
            {error ? (
              <Text
                role="alert"
                className="text-center font-body text-body-sm text-error"
              >
                {error}
              </Text>
            ) : null}
            <Button variant="secondary" onPress={handleSignOut}>
              Sign out
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
