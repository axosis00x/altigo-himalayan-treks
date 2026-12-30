import Link from "next/link"

import { BookingsTable } from "@/components/dashboard/bookings-table"
import { Empty, PageHead, Panel, Stats } from "@/components/dashboard/page-ui"
import { Button } from "@/components/ui/button"
import { requireRole } from "@/lib/auth"
import { toBookingRow } from "@/lib/booking-rows"
import { prisma } from "@/lib/db"

export default async function MyBookingsPage() {
  const user = await requireRole("CUSTOMER", "/dashboard/customer")

  const bookings = await prisma.booking.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  })
  const count = (status: string) => bookings.filter((booking) => booking.status === status).length

  return (
    <div className="space-y-6">
      <PageHead title="My bookings">
        <Button asChild>
          <Link href="/dashboard/customer/new-booking">New booking</Link>
        </Button>
      </PageHead>

      {bookings.length ? (
        <>
          <Stats
            items={[
              { label: "Approved", value: count("APPROVED") },
              { label: "Pending", value: count("PENDING") },
              { label: "Rejected", value: count("REJECTED") },
            ]}
          />
          <Panel flush>
            <BookingsTable rows={bookings.map(toBookingRow)} />
          </Panel>
        </>
      ) : (
        <Panel>
          <Empty title="No bookings yet">
            <p>Pick a trek and we&apos;ll confirm your dates.</p>
            <Button asChild variant="outline" className="mt-5">
              <Link href="/dashboard/customer/packages">Browse packages</Link>
            </Button>
          </Empty>
        </Panel>
      )}
    </div>
  )
}
