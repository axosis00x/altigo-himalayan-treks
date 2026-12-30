import BookingForm from "@/components/booking-form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireRole } from "@/lib/auth"
import { getBookingOptions } from "@/lib/content"

export default async function NewBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; package?: string }>
}) {
  const user = await requireRole("CUSTOMER", "/dashboard/customer/new-booking")
  const query = await searchParams

  return (
    <div className="space-y-6">
      <PageHead title="New booking" />
      <BookingForm
        {...await getBookingOptions(query.lang)}
        initialPackageId={query.package}
        user={{ fullName: user.fullName, email: user.email }}
      />
    </div>
  )
}
