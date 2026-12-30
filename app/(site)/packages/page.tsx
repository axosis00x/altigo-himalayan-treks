import { toPackageSummary } from "@/components/package-card";
import PackageList from "@/components/package-list";
import { PageShell } from "@/components/page-shell";
import { getAllPackages } from "@/lib/content";
import { resolveLocale } from "@/lib/locale";

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = resolveLocale((await searchParams).lang);
  const packages = await getAllPackages(locale);

  return (
    <PageShell>
      <PackageList packages={packages.map(toPackageSummary)} locale={locale} />
    </PageShell>
  );
}
