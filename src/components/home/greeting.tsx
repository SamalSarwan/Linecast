import { useUser } from "@clerk/expo";
import { Text, View } from "react-native";

import { useGreeting } from "@/hooks/use-greeting";

export function Greeting() {
  const greeting = useGreeting();
  const { user } = useUser();

  return (
    <View className="gap-xs">
      <Text
        role="heading"
        className="font-heading text-display-md text-on-surface"
      >
        {greeting}
        {user?.firstName ? (
          <>
            , <Text className="font-flourish">{user.firstName}</Text>
          </>
        ) : null}
      </Text>
      <Text className="font-body text-body-md text-on-surface-variant">
        What should we voice today?
      </Text>
    </View>
  );
}
