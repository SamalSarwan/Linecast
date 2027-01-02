import "@/global.css";

import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Fraunces_400Regular_Italic } from "@expo-google-fonts/fraunces/400Regular_Italic";
import { Fraunces_700Bold } from "@expo-google-fonts/fraunces/700Bold";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";
import { QueryClientProvider } from "@tanstack/react-query";
import { setAudioModeAsync } from "expo-audio";
import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { queryClient } from "@/lib/query/client";
import { useStudioStore } from "@/store/studio-store";

SplashScreen.preventAutoHideAsync();

// Colors for what the navigator draws itself, such as screen backgrounds.
const toNavigationTheme = (
  base: typeof DefaultTheme,
  colors: typeof light,
) => ({
  ...base,
  colors: {
    ...base.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors["on-surface"],
    border: colors.border,
  },
});

const navigationThemes = {
  light: toNavigationTheme(DefaultTheme, light),
  dark: toNavigationTheme(DarkTheme, dark),
};

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

// Play voice overs even when iPhone's silent swith is on
setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});

// Lets the upgrade page return to the app after checkout. Expo Go uses exp:// links.
const APP_PROTOCOLS = __DEV__ ? ["linecast:", "exp:", "exps:"] : ["linecast:"];

export default function RootLayout() {
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      tokenCache={tokenCache}
      allowedRedirectProtocols={APP_PROTOCOLS}
    >
      <QueryClientProvider client={queryClient}>
        <RootNavigator />
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function RootNavigator() {
  const colorScheme = useColorScheme();
  // These names must match fontFamily in src/constants/theme.js.
  const [loaded, error] = useFonts({
    Fraunces_400Regular_Italic,
    Fraunces_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });
  const { isLoaded, isSignedIn } = useAuth();
  const ready = (loaded || error) && isLoaded;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    if (error) console.error("Fonts failed to load", error);
  }, [error]);

  // Otherwise the next person to sign in could see the last user's data or open project.
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      queryClient.clear();
      useStudioStore.getState().setProjectId(null);
    }
  }, [isLoaded, isSignedIn]);

  if (!ready) return null;

  return (
    <ThemeProvider value={navigationThemes[colorScheme]}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="settings" options={{ presentation: "modal" }} />
          <Stack.Screen
            name="plan"
            options={{ presentation: "fullScreenModal" }}
          />
        </Stack.Protected>

        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
