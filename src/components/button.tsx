import { Pressable, type PressableProps, Text } from "react-native";

type BaseProps = Omit<PressableProps, "children" | "className"> & {
  children: string;
};

const VARIANTS = {
  primary: {
    box: "bg-primary shadow-hard active:bg-primary-pressed active:shadow-hard-sm",
    text: "text-on-primary",
  },
  secondary: {
    box: "bg-surface shadow-hard-sm active:shadow-none",
    text: "text-on-surface",
  },
};

type ButtonProps = BaseProps & { variant?: keyof typeof VARIANTS };

export function Button({
  children,
  disabled,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <Pressable
      role="button"
      disabled={disabled}
      {...props}
      className={`min-h-[44px] items-center justify-center rounded-md border-2 border-border px-[20px] active:translate-x-[1px] active:translate-y-[1px] ${VARIANTS[variant].box} ${disabled ? "opacity-50" : ""}`}
    >
      <Text
        className={`font-label text-label-md uppercase ${VARIANTS[variant].text}`}
      >
        {children}
      </Text>
    </Pressable>
  );
}

type TextButtonProps = BaseProps & {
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
