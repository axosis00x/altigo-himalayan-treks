const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const usdFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatDate = (value: Date | string) => dateFormat.format(new Date(value));
export const formatUsd = (amount: number) => usdFormat.format(amount);

export const parsePrice = (value: string) => Number(value.replace(/[^0-9.]/g, "") || 0);

/** Lowest per-person price across a package's group-size tiers. 0 when none is set. */
export function lowestPrice(tiers: { price: string }[]) {
  const amounts = tiers.map((tier) => parsePrice(tier.price)).filter((amount) => amount > 0);
  return amounts.length ? Math.min(...amounts) : 0;
}
