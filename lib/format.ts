const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const usdFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatDate = (value: Date | string) => dateFormat.format(new Date(value));
export const formatUsd = (amount: number) => usdFormat.format(amount);

export function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export const parsePrice = (value: string) => Number(value.replace(/[^0-9.]/g, "") || 0);

/** Lowest per-person price across a package's group-size tiers. 0 when none is set. */
export function lowestPrice(tiers: { price: string }[]) {
  const amounts = tiers.map((tier) => parsePrice(tier.price)).filter((amount) => amount > 0);
  return amounts.length ? Math.min(...amounts) : 0;
}
