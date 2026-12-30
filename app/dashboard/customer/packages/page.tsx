import { PageHead } from "@/components/dashboard/page-ui"
import { toPackageSummary } from "@/components/package-card"
import PackageList from "@/components/package-list"
import { requireRole } from "@/lib/auth"
import { getAllPackages } from "@/lib/content"
import { resolveLocale } from "@/lib/locale"

export default async function CustomerPackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  await requireRole("CUSTOMER", "/dashboard/customer/packages")
  const locale = resolveLocale((await searchParams).lang)
  const packages = await getAllPackages(locale)

  return (
    <div className="space-y-6">
      <PageHead title="Packages" />
      <PackageList packages={packages.map(toPackageSummary)} locale={locale} embedded />
    </div>
  )
}
