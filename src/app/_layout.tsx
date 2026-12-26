import "@/global.css";

import { Fraunces_400Regular_Italic } from "@expo-google-fonts/fraunces/400Regular_Italic";
import { Fraunces_700Bold } from "@expo-google-fonts/fraunces/700Bold";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";
import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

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

export default function RootLayout() {
  const colorScheme = useColorScheme();
  // These names must match fontFamily in src/constants/theme.js.
  const [loaded, error] = useFonts({
    Fraunces_400Regular_Italic,
    Fraunces_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });
  const ready = loaded || error;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    if (error) console.error("Fonts failed to load", error);
  }, [error]);

  if (!ready) return null;

  return (
    <ThemeProvider value={navigationThemes[colorScheme]}>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
