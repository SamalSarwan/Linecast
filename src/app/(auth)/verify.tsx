import { isClerkAPIResponseError, useSignIn, useSignUp } from "@clerk/expo";
import { Link, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthScreen } from "@/components/auth-screen";
import { Button, TextButton } from "@/components/button";
import { CodeInput } from "@/components/code-input";
import { CODE_LENGTH } from "@/constants/auth";
import { getErrorMessage } from "@/lib/error";

const EXPIRED_MESSAGE = "This code has expired. Please enter your email again.";

export default function VerifyScreen() {
  const { flow } = useLocalSearchParams<{ flow?: "sign-in" | "sign-up" }>();
  const isSignUp = flow === "sign-up";
  const { signIn, fetchStatus: signInStatus } = useSignIn();
  const { signUp, fetchStatus: signUpStatus } = useSignUp();
  const attempt = isSignUp ? signUp : signIn;
  const isBusy = (isSignUp ? signUpStatus : signInStatus) === "fetching";
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [resent, setResent] = useState(false);

  const handleVerify = async () => {
    setError(undefined);
    setResent(false);
    // Clerk has nothing to verify if this page was opened directly.
    if (!attempt.id) return setError(EXPIRED_MESSAGE);

    // Already complete when only starting the session failed last time.
    if (attempt.status !== "complete") {
      const { error: verifyError } = isSignUp
        ? await signUp.verifications.verifyEmailCode({ code })
        : await signIn.emailCode.verifyCode({ code });
      if (verifyError) {
        setError(getErrorMessage(verifyError));
        // Clerk rejected the code, so make room for another. Keep it if the network failed.
        if (isClerkAPIResponseError(verifyError)) setCode("");
        return;
      }
    }

    if (attempt.status !== "complete") {
      // The Clerk dashboard asks for something the app doesn't, such as a password or MFA.
      console.error("Clerk needs another step", {
        status: attempt.status,
        missingFields: isSignUp ? signUp.missingFields : undefined,
      });
      setError("We couldn't finish signing you in. Please contact support.");
      return;
    }

    // Starts the session. The root layout then swaps this screen for the tabs.
    const { error: finalizeError } = await attempt.finalize();
    if (finalizeError) setError(getErrorMessage(finalizeError));
  };

  const handleResend = async () => {
    setError(undefined);
    setResent(false);
    if (!attempt.id) return setError(EXPIRED_MESSAGE);

    const { error: sendError } = isSignUp
      ? await signUp.verifications.sendEmailCode()
      : await signIn.emailCode.sendCode();
    if (sendError) return setError(getErrorMessage(sendError));

    setCode("");
    setResent(true);
  };

  return (
    <AuthScreen title="Check your" flourish="email">
      <Text className="text-center font-body-regular text-body-md text-on-surface-variant">
        Enter the {CODE_LENGTH}-digit code we sent you.
      </Text>

      <CodeInput
        value={code}
        error={error}
        onChangeText={(text) => {
          setCode(text);
          setError(undefined);
        }}
      />

      <Button
        onPress={handleVerify}
        disabled={isBusy || code.length !== CODE_LENGTH}
      >
        {isSignUp ? "Verify email" : "Sign in"}
      </Button>

      <View>
        {resent ? (
          <Text
            role="status"
            className="text-center font-body text-body-sm text-on-surface"
          >
            We sent you a new code.
          </Text>
        ) : null}
        <TextButton
          prompt="Didn't get it?"
          onPress={handleResend}
          disabled={isBusy}
        >
          Resend code
        </TextButton>
        <Link href={isSignUp ? "/sign-up" : "/sign-in"} dismissTo asChild>
          <TextButton>Use a different email</TextButton>
        </Link>
      </View>
    </AuthScreen>
  );
}
