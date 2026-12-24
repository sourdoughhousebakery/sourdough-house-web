const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeBakeDropEmail(value: string) {
  return value.trim().toLowerCase();
}

export function isValidBakeDropEmail(value: string) {
  const email = normalizeBakeDropEmail(value);
  return email.length >= 5 && email.length <= 254 && EMAIL_PATTERN.test(email);
}

export type BakeDropSignupStatus = "success" | "already-subscribed" | "invalid" | "error";

export type BakeDropSignupResult = {
  status: BakeDropSignupStatus;
  message: string;
};

export const BAKE_DROP_MESSAGES = {
  success: "You're on the list! We'll email you ahead of our next Double Oak bake.",
  alreadySubscribed: "Looks like you're already on the Bake Drop List—watch your inbox before our next drop.",
  invalid: "Please enter a valid email address.",
  error: "Something went wrong—please try again in a moment."
} as const;
