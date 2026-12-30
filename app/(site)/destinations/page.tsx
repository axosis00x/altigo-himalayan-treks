import DestinationList from "@/components/destination-list";
import { getDestinationSummaries } from "@/lib/content";
import { resolveLocale } from "@/lib/locale";

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = resolveLocale((await searchParams).lang);

  return <DestinationList destinations={await getDestinationSummaries(locale)} locale={locale} />;
}
