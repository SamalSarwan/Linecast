import { PlusIcon } from "phosphor-react-native/src/icons/Plus";
import { Pressable, type PressableProps } from "react-native";

import { light } from "@/constants/colors";

type FabProps = Omit<PressableProps, "children" | "className"> & {
  accessibilityLabel: string;
};

/** The floating plus button. Place it last in a full-height screen. */
export function Fab(props: FabProps) {
  return (
    <Pressable
      role="button"
      {...props}
      className="absolute bottom-lg right-gutter size-control-lg items-center justify-center rounded-lg border-2 border-border bg-primary shadow-hard active:translate-x-[1px] active:translate-y-[1px] active:bg-primary-pressed active:shadow-hard-sm"
    >
      <PlusIcon size={32} weight="bold" color={light["on-primary"]} />
    </Pressable>
  );
}
