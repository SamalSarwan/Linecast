import type { Icon } from "phosphor-react-native";
import { Pressable, type PressableProps } from "react-native";

import { dark, light } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

type IconButtonProps = Omit<PressableProps, "children" | "className"> & {
  icon: Icon;
  accessibilityLabel: string;
  weight?: "bold" | "fill";
};

export function IconButton({
  icon: Icon,
  weight = "bold",
  ...props
}: IconButtonProps) {
  const colors = { light, dark }[useColorScheme()];

  return (
    <Pressable
      role="button"
      {...props}
      className={`size-control items-center justify-center rounded-md border-2 border-border bg-surface shadow-hard-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${props.disabled ? "opacity-50" : ""}`}
    >
      <Icon size={20} weight={weight} color={colors["on-surface"]} />
    </Pressable>
  );
}
