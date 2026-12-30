import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackageView from "@/components/package-view";
import { getPackageById } from "@/lib/content";
import { lowestPrice } from "@/lib/format";
import { getClosure } from "@/lib/closures";
import { resolveLocale } from "@/lib/locale";
import { absoluteUrl, jsonLd, packageImage, SITE_NAME, SITE_URL } from "@/lib/seo";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const query = await searchParams;
  const locale = resolveLocale(query.lang);
  const item = await getPackageById(id, locale);

  if (!item) {
    return {
      title: "Package Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${item.name} in Nepal`;
  const description = `${item.summary} Duration: ${item.duration}. Max altitude: ${item.altitude}. Difficulty: ${item.difficulty}.`;
  const image = absoluteUrl(packageImage(item));
  const canonicalPath = `/packages/${item.id}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: item.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function PackageDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  const locale = resolveLocale(query.lang);
  const item = await getPackageById(id, locale);

  if (!item) {
    notFound();
  }

  const packageJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: item.name,
    description: item.summary,
    url: `${SITE_URL}/packages/${item.id}`,
    image: absoluteUrl(packageImage(item)),
    touristType: item.idealFor,
    provider: {
      "@type": "TravelAgency",
      name: SITE_NAME,
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: lowestPrice(item.pricing) || undefined,
      url: `${SITE_URL}/packages/${item.id}`,
      availability: `https://schema.org/${getClosure(item.id) ? "OutOfStock" : "InStock"}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Packages",
        item: `${SITE_URL}/packages`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: `${SITE_URL}/packages/${item.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(packageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />
      <PackageView item={item} locale={locale} />
    </>
  );
}
