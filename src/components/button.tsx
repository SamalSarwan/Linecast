import { Pressable, type PressableProps, Text } from "react-native";

type ButtonProps = Omit<PressableProps, "children" | "className"> & {
  children: string;
};

export function Button({ children, disabled, ...props }: ButtonProps) {
  return (
    <Pressable
      role="button"
      disabled={disabled}
      {...props}
      className={`min-h-[44px] items-center justify-center rounded-md border-2 border-border bg-primary px-[20px] shadow-hard active:translate-x-[1px] active:translate-y-[1px] active:bg-primary-pressed active:shadow-hard-sm ${disabled ? "opacity-50" : ""}`}
    >
      <Text className="font-label text-label-md uppercase text-on-primary">
        {children}
      </Text>
    </Pressable>
  );
}

type TextButtonProps = ButtonProps & {
  /** Plain text before the underlined action. */
  prompt?: string;
};

/** A low-emphasis action. Wrap it in <Link asChild> to navigate. */
export function TextButton({ prompt, children, ...props }: TextButtonProps) {
  return (
    <Pressable
      role="button"
      {...props}
      className="min-h-[44px] items-center justify-center active:opacity-60"
    >
      <Text className="text-center font-body-regular text-body-md text-on-surface-variant">
        {prompt ? `${prompt} ` : null}
        <Text className="font-label text-on-surface underline">{children}</Text>
      </Text>
    </Pressable>
  );
}
