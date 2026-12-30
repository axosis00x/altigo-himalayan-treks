import { PageHead } from "@/components/dashboard/page-ui"
import DestinationList from "@/components/destination-list"
import { requireRole } from "@/lib/auth"
import { getDestinationSummaries } from "@/lib/content"
import { resolveLocale } from "@/lib/locale"

export default async function CustomerDestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  await requireRole("CUSTOMER", "/dashboard/customer/destinations")
  const locale = resolveLocale((await searchParams).lang)

  return (
    <div className="space-y-6">
      <PageHead title="Destinations" />
      <DestinationList
        destinations={await getDestinationSummaries(locale)}
        locale={locale}
        embedded
      />
    </div>
  )
}
