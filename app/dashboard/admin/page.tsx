import { Analytics } from "@/components/dashboard/analytics"
import { lastDays, MAX_RANGE, parseRange } from "@/lib/analytics"
import { requireRole } from "@/lib/auth"
import type { BookingStatus } from "@/lib/booking"
import { toBookingRow } from "@/lib/booking-rows"
import { prisma } from "@/lib/db"

function parseStatus(value?: string): "ALL" | BookingStatus {
  const status = value?.toUpperCase()
  return status === "PENDING" || status === "APPROVED" || status === "REJECTED" ? status : "ALL"
}

export default async function OverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; segment?: string }>
}) {
  await requireRole("ADMIN", "/dashboard/admin")

  const query = await searchParams
  const today = new Date().toISOString()
  const bookings = await prisma.booking.findMany({
    where: { createdAt: { gte: new Date(lastDays(today, MAX_RANGE)[0]) } },
    orderBy: { createdAt: "desc" },
    include: { user: { select: { fullName: true, email: true } } },
  })

  return (
    <Analytics
      bookings={bookings.map(toBookingRow)}
      today={today}
      initialRange={parseRange(query.range)}
      initialStatus={parseStatus(query.segment)}
    />
  )
}
