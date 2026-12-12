/**
 * "DEVELOPMENT" = every feature open, no sign-in or payment.
 * "PRODUCTION"  = registration + plan checks.
 *
 * Set NEXT_PUBLIC_APP_ENV in .env.local (see .env.example).
 */
export const APP_ENV: "DEVELOPMENT" | "PRODUCTION" =
  process.env.NEXT_PUBLIC_APP_ENV === "PRODUCTION" ? "PRODUCTION" : "DEVELOPMENT";

export const DEV = APP_ENV === "DEVELOPMENT";

/** e.g. "$19 / month". Leave unset to show "Price to be set". */
export const PRO_PRICE: string | null = process.env.NEXT_PUBLIC_PRO_PRICE || null;
export const price = () => PRO_PRICE ?? "Price to be set";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
