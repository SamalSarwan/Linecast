import { useEffect, useState } from "react";

function getGreeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
}

const greetingNow = () => getGreeting(new Date().getHours());

/** Checked every minute, because the Home tab can stay open all day. */
export function useGreeting() {
  const [greeting, setGreeting] = useState(greetingNow);

  useEffect(() => {
    const timer = setInterval(() => setGreeting(greetingNow()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return greeting;
}
