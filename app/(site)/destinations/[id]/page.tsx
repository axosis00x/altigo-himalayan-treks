import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import ClosureNotice from "@/components/closure-notice";
import { PageShell } from "@/components/page-shell";
import TrekRoute from "@/components/trek-route";
import { Button } from "@/components/ui/button";
import Weather from "@/components/weather";
import { getClosure } from "@/lib/closures";
import { getDestinationById, getPackageById } from "@/lib/content";
import { localePath, resolveLocale } from "@/lib/locale";
import { absoluteUrl, jsonLd, SITE_URL } from "@/lib/seo";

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
  const destination = await getDestinationById(id, locale);

  if (!destination) {
    return {
      title: "Destination Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${destination.name} Trek Guide`;
  const description = `${destination.desc} Region: ${destination.region}. Duration: ${destination.duration}. Best season: ${destination.bestSeason}.`;
  const canonicalPath = `/destinations/${destination.id}`;
  const image = absoluteUrl(destination.image);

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
          alt: destination.name,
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

const destinationGallery: Record<string, string[]> = {
  "everest-base-camp": [
    "/ebc/1.jpg",
    "/ebc/3.jpg",
    "/ebc/5.jpg",
    "/ebc/7.jpg",
    "/ebc/9.jpg",
  ],
  "annapurna-circuit": [
    "/abc/1.jpg",
    "/abc/3.jpg",
    "/abc/5.jpg",
    "/abc/7.jpg",
    "/abc/9.jpg",
  ],
  "annapurna-semi-circuit": [
    "/abc/2.jpg",
    "/abc/4.jpg",
    "/abc/6.jpg",
    "/abc/8.jpg",
    "/abc/10.jpg",
  ],
  "everest-gokyo-cho-la": [
    "/ebc/2.jpg",
    "/ebc/4.jpg",
    "/ebc/6.jpg",
    "/ebc/8.jpg",
    "/ebc/9.jpg",
  ],
  "lower-dolpo-trek": [
    "/backgrounds/bg2.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg7.jpeg",
    "/backgrounds/bg9.jpeg",
    "/gallery/image11.jpeg",
  ],
  "nar-phu-valley-jomsom": [
    "/backgrounds/bg2.jpeg",
    "/backgrounds/bg4.jpeg",
    "/backgrounds/bg6.jpeg",
    "/backgrounds/bg8.jpeg",
    "/gallery/image4.jpeg",
  ],
  "sacred-valley-ruby-valley": [
    "/backgrounds/bg3.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg7.jpeg",
    "/backgrounds/bg9.jpeg",
    "/gallery/image6.jpeg",
  ],
  "upper-mustang": [
    "/upper-mustang/jomsom.jpg",
    "/upper-mustang/kagbeni.jpg",
    "/upper-mustang/ghami.jpg",
    "/upper-mustang/lomanthang.jpg",
    "/upper-mustang/tsarang.jpg",
  ],
  "poon-hill": [
    "/gallery/image7.jpeg",
    "/gallery/image5.jpeg",
    "/backgrounds/bg3.jpeg",
    "/gallery/image6.jpeg",
    "/backgrounds/bg6.jpeg",
  ],
  "langtang-valley": [
    "/gallery/image8.jpeg",
    "/backgrounds/bg5.jpeg",
    "/gallery/image4.jpeg",
    "/backgrounds/bg4.jpeg",
    "/gallery/image2.jpeg",
  ],
};

const COPY = {
  en: {
    back: "All destinations",
    region: "Region",
    duration: "Duration",
    maxElevation: "Max elevation",
    difficulty: "Difficulty",
    bestSeason: "Best season",
    permits: "Permits",
    route: "Approximate route",
    trailGallery: "Trail gallery",
    book: "Book this trip",
  },
  es: {
    back: "Todos los destinos",
    region: "Región",
    duration: "Duración",
    maxElevation: "Altitud máxima",
    difficulty: "Dificultad",
    bestSeason: "Mejor temporada",
    permits: "Permisos",
    route: "Ruta aproximada",
    trailGallery: "Galería de ruta",
    book: "Reservar este viaje",
  },
  zh: {
    back: "全部目的地",
    region: "地区",
    duration: "行程天数",
    maxElevation: "最高海拔",
    difficulty: "难度",
    bestSeason: "最佳季节",
    permits: "许可",
    route: "大致路线",
    trailGallery: "路线相册",
    book: "立即预订",
  },
};

export default async function DestinationDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  const locale = resolveLocale(query.lang);
  const destination = await getDestinationById(id, locale);

  if (!destination) {
    notFound();
  }
  const galleryImages = destinationGallery[id] || [destination.image];
  const destinationJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.desc,
    url: `${SITE_URL}/destinations/${destination.id}`,
    image: galleryImages.map((src) => absoluteUrl(src)),
    geo: {
      "@type": "GeoCoordinates",
      latitude: destination.lat,
      longitude: destination.lng,
    },
    touristType: destination.difficulty,
    containedInPlace: {
      "@type": "Country",
      name: "Nepal",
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
        name: "Destinations",
        item: `${SITE_URL}/destinations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: destination.name,
        item: `${SITE_URL}/destinations/${destination.id}`,
      },
    ],
  };

  const copy = COPY[locale];
  const hasPackage = Boolean(await getPackageById(id));
  const facts = [
    [copy.region, destination.region],
    [copy.duration, destination.duration],
    [copy.maxElevation, destination.elevation],
    [copy.difficulty, destination.difficulty],
    [copy.bestSeason, destination.bestSeason],
    [copy.permits, destination.permits],
  ];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(destinationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />

      <Link
        href={localePath("/destinations", locale)}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {copy.back}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            {destination.name}
          </h1>
          <p className="mt-5 leading-relaxed whitespace-pre-line text-zinc-300 sm:text-lg">
            {destination.desc}
          </p>
          <div className="mt-8">
            {getClosure(id) ? (
              <ClosureNotice trekId={id} locale={locale} />
            ) : (
              <Button asChild size="lg">
                <Link href={localePath(hasPackage ? `/packages/${id}` : "/booking", locale)}>
                  {copy.book}
                </Link>
              </Button>
            )}
          </div>
          <div className="mt-10">
            <TrekRoute
              center={destination.mapCenter}
              zoom={destination.mapZoom}
              trail={destination.trailCoordinates}
              title={copy.route}
              locale={locale}
            />
          </div>
        </div>

        <dl className="space-y-4 border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {facts.map(([label, value]) =>
            value ? (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ) : null,
          )}
          <Weather lat={destination.lat} lng={destination.lng} locale={locale} />
        </dl>
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">{copy.trailGallery}</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {galleryImages.map((src, index) => (
          <div
            key={src}
            className="relative aspect-[4/3] overflow-hidden rounded-xl first:col-span-2 first:row-span-2 first:aspect-auto"
          >
            <Image
              src={src}
              alt={`${destination.name} ${index + 1}`}
              fill
              sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </PageShell>
  );
}
