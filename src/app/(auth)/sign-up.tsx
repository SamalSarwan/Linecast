import { isClerkAPIResponseError, useSignUp } from "@clerk/expo";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthScreen } from "@/components/auth-screen";
import { Button, TextButton } from "@/components/button";
import { TextField } from "@/components/text-field";
import { getErrorMessage } from "@/lib/error";
import { validateEmail, validateName } from "@/utils/validation";

/** `form` is for problems that don't belong to one field. */
type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  form?: string;
};

const FIELD_BY_CLERK_PARAM: Record<string, keyof FormErrors> = {
  first_name: "firstName",
  last_name: "lastName",
  email_address: "email",
};

/** Puts each of Clerk's errors under the field it is about. */
function toFormErrors(error: unknown): FormErrors {
  if (!isClerkAPIResponseError(error) || !error.errors.length) {
    return { form: getErrorMessage(error) };
  }

  const formErrors: FormErrors = {};
  for (const { meta, longMessage, message } of error.errors) {
    const field = FIELD_BY_CLERK_PARAM[meta?.paramName ?? ""] ?? "form";
    formErrors[field] ??= longMessage || message;
  }
  return formErrors;
}

export default function SignUpScreen() {
  const { signUp, fetchStatus } = useSignUp();
  const isSubmitting = fetchStatus === "fetching";
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: keyof FormErrors) =>
    setErrors((current) => ({ ...current, [field]: undefined }));

  const handleSubmit = async () => {
    const invalid: FormErrors = {
      firstName: validateName(firstName, "first name"),
      lastName: validateName(lastName, "last name"),
      email: validateEmail(email),
    };
    setErrors(invalid);
    if (Object.values(invalid).some(Boolean)) return;

    // Clerk returns errors here instead of throwing, including network failures.
    const { error: createError } = await signUp.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      emailAddress: email.trim(),
    });
    if (createError) {
      setErrors(toFormErrors(createError));
      return;
    }

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) {
      setErrors(toFormErrors(sendError));
      return;
    }

    router.push({ pathname: "/verify", params: { flow: "sign-up" } });
  };

  return (
    <AuthScreen title="Create your" flourish="account">
      <View className="flex-row gap-md">
        <View className="flex-1">
          <TextField
            label="First name"
            value={firstName}
            error={errors.firstName}
            onChangeText={(text) => {
              setFirstName(text);
              clearError("firstName");
            }}
            autoComplete="given-name"
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>
        <View className="flex-1">
          <TextField
            label="Last name"
            value={lastName}
            error={errors.lastName}
            onChangeText={(text) => {
              setLastName(text);
              clearError("lastName");
            }}
            autoComplete="family-name"
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>
      </View>

      <TextField
        label="Email"
        value={email}
        error={errors.email}
        onChangeText={(text) => {
          setEmail(text);
          clearError("email");
        }}
        placeholder="you@example.com"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />

      {errors.form ? (
        <Text
          role="alert"
          className="text-center font-body text-body-sm text-error"
        >
          {errors.form}
        </Text>
      ) : null}

      <Button onPress={handleSubmit} disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </Button>

      <View className="gap-sm">
        {/* Clerk shows its bot check here on web. It isn't used on iOS or Android. */}
        <View nativeID="clerk-captcha" />
        <Text className="text-center font-body-regular text-body-sm text-on-surface-variant">
          We&apos;ll email you a code to confirm your address.
        </Text>
        <Link href="/sign-in" dismissTo asChild>
          <TextButton prompt="Already have an account?">Sign in</TextButton>
        </Link>
      </View>
    </AuthScreen>
  );
}
