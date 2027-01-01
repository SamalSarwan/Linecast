import { Redirect } from "expo-router";

// Expo Router needs this file next to upgrade.web.tsx. Plans are only sold on the web,
// so on a phone /upgrade opens Settings.
export default function Upgrade() {
  return <Redirect href="/settings" />;
}
