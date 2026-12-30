import { Requests } from "@/components/dashboard/requests"
import { requireRole } from "@/lib/auth"
import { toBookingRow } from "@/lib/booking-rows"
import { prisma } from "@/lib/db"

export default async function BookingsPage() {
  await requireRole("ADMIN", "/dashboard/admin/customers")

  const [bookings, customers] = await Promise.all([
    prisma.booking.findMany({
      where: { user: { role: "CUSTOMER" } },
      orderBy: { createdAt: "desc" },
      include: { user: { select: { fullName: true, email: true } } },
    }),
    prisma.user.findMany({
      where: { role: "CUSTOMER" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        country: true,
        phoneNumber: true,
        createdAt: true,
      },
    }),
  ])

  return (
    <Requests
      initialBookings={bookings.map(toBookingRow)}
      customers={customers.map((customer) => ({
        id: customer.id,
        name: customer.fullName,
        email: customer.email,
        country: customer.country,
        phone: customer.phoneNumber,
        joined: customer.createdAt.toISOString(),
      }))}
    />
  )
}
