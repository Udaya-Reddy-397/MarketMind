import type { RateBook } from "./types.ts";

/** Foreign currency units per 1 USD. ECB reference rates via Frankfurter, 2026-11-26. */
export const SNAPSHOT_RATES: RateBook = {
  base: "USD",
  date: "2026-11-26",
  perUsd: {
    USD: 1,
    EUR: 0.91116,
    GBP: 0.76314,
    INR: 92.45,
    JPY: 159.26,
  },
  source: "snapshot",
  note: "Reference snapshot of ECB rates via Frankfurter for 2026-11-26 (foreign units per 1 USD). This is not a live quote until you refresh rates.",
};

export function convertToUsd(price: number, currency: string, book: RateBook): number | null {
  const code = currency.toUpperCase();
  const perUsd = book.perUsd[code];
  if (!perUsd || perUsd <= 0 || !Number.isFinite(price)) return null;
  return price / perUsd;
}

export function fromUsd(usd: number, target: string, book: RateBook): number | null {
  const code = target.toUpperCase();
  const perUsd = book.perUsd[code];
  if (!perUsd || perUsd <= 0 || !Number.isFinite(usd)) return null;
  return usd * perUsd;
}
