import { useAuth, useClerk } from "@clerk/expo";
import { PricingTable, UserProfile } from "@clerk/expo/web";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";

import { Button, TextButton } from "@/components/button";
import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

// The return link comes from the URL, so only links that open the app are accepted.
function appLink(url?: string) {
  return url && /^(linecast|exps?):\/\//.test(url) ? url : undefined;
}

/** Clerk's plans and checkout. The app opens this page through useUpgrade. */
export default function Upgrade() {
  const params = useLocalSearchParams<{
    return?: string;
    manage?: string;
    __clerk_status?: string;
    __clerk_error_code?: string;
  }>();
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const colors = { light, dark }[useColorScheme()];

  const backToApp = appLink(params.return);
  const signInFailed = params.__clerk_status === "session_transfer_failed";
  // "Manage subscription" opens Clerk's profile on its Billing page, where Pro can be cancelled or changed
  const manage = params.manage === "1";

  useEffect(() => {
    // UserProfile keeps its pages in the URL hash; start on Billing instead of Account
    if (manage && !window.location.hash) window.location.hash = "/billing";
  }, [manage]);

  const appearance = {
    variables: {
      colorPrimary: colors.primary,
      colorPrimaryForeground: colors["on-primary"],
      colorBackground: colors.surface,
      colorForeground: colors["on-surface"],
      colorMutedForeground: colors["on-surface-variant"],
      colorNeutral: colors["on-surface"],
      colorInput: colors.surface,
      colorInputForeground: colors["on-surface"],
      colorDanger: colors.error,
    },
  };

  const goBack = () => {
    if (backToApp) window.location.assign(backToApp);
    else router.replace("/");
  };

  let content;
  if (signInFailed || !isSignedIn) {
    // Never show the plans here: the browser may be signed in as someone else, who would be charged.
    const otherUser =
      isSignedIn && params.__clerk_error_code === "other_user_signed_in";
    content = (
      <View className="w-full max-w-[600px] gap-md self-center">
        <Text
          role="alert"
          className="text-center font-body text-body-md text-on-surface"
        >
          {otherUser
            ? "This browser is signed in to a different account. Sign out here, then open this page from the app again."
            : "We couldn't sign you in here. Go back to Linecast and try again."}
        </Text>
        {otherUser ? (
          <Button
            variant="secondary"
            onPress={() => signOut({ redirectUrl: window.location.href })}
          >
            Sign out
          </Button>
        ) : null}
      </View>
    );
  } else if (manage) {
    content = (
      <View className="items-center">
        <UserProfile routing="hash" appearance={appearance} />
      </View>
    );
  } else {
    content = (
      <PricingTable
        highlightedPlan="pro"
        newSubscriptionRedirectUrl={backToApp ?? "/"}
        appearance={appearance}
        checkoutProps={{ appearance }}
      />
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-gutter py-xl"
    >
      <View className="w-full max-w-[960px] gap-xl self-center">
        <Text
          role="heading"
          className="text-center font-heading text-headline-lg text-on-surface"
        >
          {manage ? "Manage your" : "Choose your"}
          <Text className="font-flourish"> plan</Text>
        </Text>
        {content}
        <TextButton onPress={goBack}>Back to Linecast</TextButton>
      </View>
    </ScrollView>
  );
}
