import type { Booking } from "@prisma/client"

import type { BookingRow } from "@/components/dashboard/bookings-table"
import { extractBookingAmount } from "@/lib/booking"

export function toBookingRow(
  booking: Booking & { user?: { fullName: string; email: string } }
): BookingRow {
  return {
    id: booking.id,
    customer: booking.user && { name: booking.user.fullName, email: booking.user.email },
    packageName: booking.packageName,
    destination: booking.destination,
    status: booking.status,
    startDate: booking.startDate.toISOString(),
    createdAt: booking.createdAt.toISOString(),
    people: booking.people,
    amount: extractBookingAmount(booking.notes),
  }
}
