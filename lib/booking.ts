export type BookingStatus = "PENDING" | "APPROVED" | "REJECTED";

/** Chart fills, checked for colour-blind separation on the dashboard's dark surface. */
export const statusColor: Record<BookingStatus, string> = {
  APPROVED: "#0f9d6e",
  PENDING: "#d18b0a",
  REJECTED: "#e5484d",
};

export const statusLabel: Record<BookingStatus, string> = {
  APPROVED: "Approved",
  PENDING: "Pending",
  REJECTED: "Rejected",
};

/** The booking form stores the quoted total inside the notes text. */
export function extractBookingAmount(notes?: string | null) {
  const match = notes?.match(/Total Price:\s*\$?([\d,]+(?:\.\d+)?)/i);
  if (!match) return null;

  const amount = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(amount) ? amount : null;
}
