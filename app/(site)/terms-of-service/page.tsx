import type { Metadata } from "next";

import DocPage, { sectionId } from "@/components/doc-page";
import { getTermsPageContent } from "@/lib/legal";
import { localePath, resolveLocale } from "@/lib/locale";
import { SITE_NAME } from "@/lib/seo";

type PageProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { metadataTitle: title, metadataDescription: description } = getTermsPageContent(
    resolveLocale((await searchParams).lang),
  );

  return {
    title,
    description,
    alternates: { canonical: "/terms-of-service" },
    openGraph: { title: `${SITE_NAME} | ${title}`, description, url: "/terms-of-service", type: "website" },
  };
}

export default async function TermsOfServicePage({ searchParams }: PageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = getTermsPageContent(locale);

  return (
    <DocPage
      title={copy.heroTitle}
      description={copy.heroDesc}
      meta={`${copy.lastUpdated}: ${copy.lastUpdatedValue}`}
      tocLabel={copy.sectionsLabel}
      sections={copy.sections.map((section, index) => ({
        id: sectionId(section.title, index),
        title: section.title,
        content: section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
      }))}
      sidebarAction={{ href: localePath("/contact", locale), label: copy.contactButton }}
      note={{ title: copy.noteTitle, text: copy.noteDesc }}
      actions={[
        { href: localePath("/privacy-policy", locale), label: copy.privacyButton },
        { href: localePath("/destinations", locale), label: copy.browseButton },
      ]}
    />
  );
}
