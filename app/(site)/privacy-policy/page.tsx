import type { Metadata } from "next";

import DocPage, { sectionId } from "@/components/doc-page";
import { getPrivacyPageContent } from "@/lib/legal";
import { localePath, resolveLocale } from "@/lib/locale";
import { SITE_NAME } from "@/lib/seo";

type PageProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { metadataTitle: title, metadataDescription: description } = getPrivacyPageContent(
    resolveLocale((await searchParams).lang),
  );

  return {
    title,
    description,
    alternates: { canonical: "/privacy-policy" },
    openGraph: { title: `${SITE_NAME} | ${title}`, description, url: "/privacy-policy", type: "website" },
  };
}

export default async function PrivacyPolicyPage({ searchParams }: PageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = getPrivacyPageContent(locale);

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
        { href: localePath("/terms-of-service", locale), label: copy.termsButton },
        { href: localePath("/guide", locale), label: copy.guideButton },
      ]}
    />
  );
}
