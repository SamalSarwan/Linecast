import { isClerkAPIResponseError } from "@clerk/expo";

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";
const ACCOUNT_NOT_FOUND_MESSAGE =
  "We couldn't find an account with this email. Create one to get started.";

/** True when someone tries to sign in with an email that has no account. */
export function isAccountNotFoundError(error: unknown): boolean {
  return (
    isClerkAPIResponseError(error) &&
    error.errors.some(({ code }) => code === "form_identifier_not_found")
  );
}

/** Turns anything caught or returned as an error into a message to show the user. */
export function getErrorMessage(error: unknown): string {
  if (isAccountNotFoundError(error)) return ACCOUNT_NOT_FOUND_MESSAGE;

  // Checked before Error: Clerk's API errors are also Errors, with a less useful message.
  if (isClerkAPIResponseError(error)) {
    const [first] = error.errors;
    return first?.longMessage || first?.message || FALLBACK_MESSAGE;
  }

  if (error instanceof Error) return error.message || FALLBACK_MESSAGE;

  return FALLBACK_MESSAGE;
}
