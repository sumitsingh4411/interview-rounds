/**
 * "Buy me a coffee": two Razorpay Payment Pages, because a page takes one currency only. India pays in rupees (UPI,
 * cards; ₹99 or more), everyone else in dollars (cards; $3 or more).
 */
export const COFFEE_PAGES = {
  inr: 'https://rzp.io/rzp/ElYlMcwl',
  usd: 'https://rzp.io/rzp/N59Txug4',
} as const;

/** The page for a visitor's two-letter country code. With no country known, the rupee page: most visitors are in India. */
export function coffeePageFor(country: string | null | undefined): string {
  const code = country?.trim().toUpperCase();
  return !code || code === 'IN' ? COFFEE_PAGES.inr : COFFEE_PAGES.usd;
}

/**
 * A static site cannot see the visitor's country, so /coffee guesses it from the browser's time zone: India has one,
 * Asia/Kolkata (Asia/Calcutta in older browsers). No time zone known, the rupee page, as above.
 */
export function coffeePageForTimeZone(timeZone: string | null | undefined): string {
  if (!timeZone) return COFFEE_PAGES.inr;
  return timeZone === 'Asia/Kolkata' || timeZone === 'Asia/Calcutta' ? COFFEE_PAGES.inr : COFFEE_PAGES.usd;
}
