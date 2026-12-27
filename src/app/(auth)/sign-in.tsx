import { useSignIn } from "@clerk/expo";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthScreen } from "@/components/auth-screen";
import { Button, TextButton } from "@/components/button";
import { TextField } from "@/components/text-field";
import { getErrorMessage } from "@/lib/error";
import { validateEmail } from "@/utils/validation";

export default function SignInScreen() {
  const { signIn, fetchStatus } = useSignIn();
  const isSending = fetchStatus === "fetching";
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string>();

  const handleSubmit = async () => {
    const invalid = validateEmail(email);
    setEmailError(invalid);
    if (invalid) return;

    // Clerk returns errors here instead of throwing, including network failures.
    const { error } = await signIn.emailCode.sendCode({
      emailAddress: email.trim(),
    });

    if (error) {
      setEmailError(getErrorMessage(error));
      return;
    }

    router.push({ pathname: "/verify", params: { flow: "sign-in" } });
  };

  return (
    <AuthScreen title="Welcome to" flourish="Linecast">
      <TextField
        label="Email"
        value={email}
        error={emailError}
        onChangeText={(text) => {
          setEmail(text);
          setEmailError(undefined);
        }}
        placeholder="you@example.com"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />

      <Button onPress={handleSubmit} disabled={isSending}>
        {isSending ? "Sending…" : "Send code"}
      </Button>

      <View className="gap-sm">
        <Text className="text-center font-body-regular text-body-sm text-on-surface-variant">
          We&apos;ll email you a sign-in code. No password needed.
        </Text>
        <Link href="/sign-up" asChild>
          <TextButton prompt="New here?">Create an account</TextButton>
        </Link>
      </View>
    </AuthScreen>
  );
}
