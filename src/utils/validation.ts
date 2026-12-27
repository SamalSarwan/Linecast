import { CODE_LENGTH } from "@/constants/auth";

// Each validator returns an error message, or undefined when the value is valid.
// Clerk makes the final check, so these only catch obvious mistakes.

export function validateEmail(value: string) {
  const email = value.trim();
  if (!email) return "Enter your email";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email";
}

/** `label` completes the message, such as "first name". */
export function validateName(value: string, label: string) {
  if (!value.trim()) return `Enter your ${label}`;
}

export function validateCode(value: string) {
  if (!/^\d+$/.test(value) || value.length !== CODE_LENGTH)
    return `Enter the ${CODE_LENGTH}-digit code`;
}
