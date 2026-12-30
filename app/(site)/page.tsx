import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Mountain, ShieldCheck, Star, Users } from "lucide-react";
import { Suspense } from "react";

import Gallery from "@/components/gallery";
import HeroBg from "@/components/hero-bg";
import SectionHead from "@/components/section-head";
import TopPackages from "@/components/top-packages";
import { Button } from "@/components/ui/button";
import { getAllPackages } from "@/lib/content";
import { localePath, resolveLocale } from "@/lib/locale";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Himalayan Trekking in Nepal",
  description:
    "Plan your Himalayan trek in Nepal with expert local guides. Compare featured routes, trekking packages, and start your custom trip with Altigo Himalayan Treks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} | Himalayan Trekking in Nepal`,
    description:
      "Plan your Himalayan trek in Nepal with expert local guides and transparent packages.",
    url: "/",
    type: "website",
    images: [
      {
        url: absoluteUrl("/backgrounds/bg9.jpeg"),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} trekking routes in Nepal`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Himalayan Trekking in Nepal`,
    description:
      "Plan your Himalayan trek in Nepal with expert local guides and transparent packages.",
    images: [absoluteUrl("/backgrounds/bg9.jpeg")],
  },
};

type PageProps = { searchParams: Promise<{ lang?: string }> };

const COPY = {
  en: {
    heroBadge: "VISIT NEPAL",
    heroTitleTop: "CONQUER THE",
    heroTitleBottom: "HIMALAYAS",
    heroDesc:
      "Experience the thrill of high-altitude trekking with certified guides. From Everest Base Camp to the Annapurna Circuit, we take you higher.",
    heroPrimary: "Find Your Trek",
    heroSecondary: "Customize Trip",
    why: {
      eyebrow: "Why Choose Us",
      shadow: "Safety",
      title: "Trusted Trek Planning",
      description:
        "Safety-first planning, local expertise, and smooth support from arrival to return.",
      points: [
        {
          title: "Expertly Curated Routes",
          desc: "Balanced trail plans built for scenery, comfort, and safe altitude progression.",
        },
        {
          title: "Certified Local Team",
          desc: "Experienced guides and support crew who know each route in real conditions.",
        },
        {
          title: "Small Group Quality",
          desc: "Fewer trekkers per group means smoother pacing and better on-trail support.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      shadow: "Reviews",
      title: "Loved by Trekkers",
      description: "Real feedback from trekkers who explored Nepal with Altigo.",
      comments: [
        {
          name: "Aarav Shah",
          text: "Everything was perfectly organized. The guide team made our Annapurna trek safe and unforgettable.",
        },
        {
          name: "Sophie Turner",
          text: "Clear communication, great accommodations, and breathtaking routes. Highly recommend Altigo.",
        },
        {
          name: "Nima Dorje",
          text: "Professional support from start to finish. The acclimatization plan was excellent.",
        },
        {
          name: "Elena Rossi",
          text: "Our Everest Base Camp trip was smooth, scenic, and well managed every day.",
        },
        {
          name: "Rohan Mehta",
          text: "Great local knowledge and very friendly team. This was my best trekking experience.",
        },
      ],
    },
    featured: {
      eyebrow: "Featured Packages",
      shadow: "Packages",
      title: "Top Packages",
      description:
        "Handpicked packages with complete itineraries, transparent pricing, and guided support.",
    },
  },
  es: {
    heroBadge: "VISITA NEPAL",
    heroTitleTop: "CONQUISTA",
    heroTitleBottom: "LOS HIMALAYAS",
    heroDesc:
      "Vive el trekking de altura con guías certificados. De Everest Base Camp a Annapurna Circuit, te llevamos más alto.",
    heroPrimary: "Encuentra tu ruta",
    heroSecondary: "Personalizar viaje",
    why: {
      eyebrow: "Por qué elegirnos",
      shadow: "Seguridad",
      title: "Planificación de confianza",
      description: "Seguridad primero, experiencia local y soporte continuo.",
      points: [
        {
          title: "Rutas bien diseñadas",
          desc: "Equilibrio entre paisaje, confort y adaptación segura.",
        },
        {
          title: "Equipo local certificado",
          desc: "Guías y soporte con experiencia real en cada ruta.",
        },
        {
          title: "Grupos pequeños",
          desc: "Menos personas, mejor ritmo y apoyo en el camino.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonios",
      shadow: "Reseñas",
      title: "Trekkers satisfechos",
      description: "Opiniones reales de quienes recorrieron Nepal con Altigo.",
      comments: [
        {
          name: "Aarav Shah",
          text: "Todo estuvo perfecto. El equipo hizo nuestro trek en Annapurna seguro e inolvidable.",
        },
        {
          name: "Sophie Turner",
          text: "Comunicación clara, alojamiento excelente y rutas increíbles. Muy recomendado.",
        },
        {
          name: "Nima Dorje",
          text: "Soporte profesional de inicio a fin. Excelente plan de aclimatación.",
        },
        {
          name: "Elena Rossi",
          text: "Nuestro viaje a Everest Base Camp fue fluido y bien organizado cada día.",
        },
        {
          name: "Rohan Mehta",
          text: "Gran conocimiento local y un equipo muy amable. Mi mejor experiencia de trekking.",
        },
      ],
    },
    featured: {
      eyebrow: "Paquetes destacados",
      shadow: "Paquetes",
      title: "Mejores paquetes",
      description: "Paquetes seleccionados con itinerarios claros y precios transparentes.",
    },
  },
  zh: {
    heroBadge: "尼泊尔",
    heroTitleTop: "征服",
    heroTitleBottom: "喜马拉雅",
    heroDesc: "与持证向导一起体验高海拔徒步。从珠峰大本营到安娜普尔纳环线，我们带你向更高处前进。",
    heroPrimary: "寻找线路",
    heroSecondary: "定制行程",
    why: {
      eyebrow: "为什么选择我们",
      shadow: "安全",
      title: "值得信赖的徒步规划",
      description: "安全优先、在地经验与全程顺畅支持。",
      points: [
        {
          title: "路线专业策划",
          desc: "兼顾景观、舒适度与稳健海拔适应。",
        },
        {
          title: "本地认证团队",
          desc: "经验丰富的向导与后勤团队熟悉真实路况。",
        },
        {
          title: "小团高品质",
          desc: "更少人数带来更稳定节奏与更好支持。",
        },
      ],
    },
    testimonials: {
      eyebrow: "口碑",
      shadow: "评价",
      title: "徒步者的选择",
      description: "来自真实徒步者的反馈与推荐。",
      comments: [
        {
          name: "Aarav Shah",
          text: "安排非常到位，向导团队让我们的安娜普尔纳之旅安全又难忘。",
        },
        {
          name: "Sophie Turner",
          text: "沟通清晰、住宿不错、线路震撼，强烈推荐。",
        },
        {
          name: "Nima Dorje",
          text: "从始至终都很专业，适应计划做得很好。",
        },
        {
          name: "Elena Rossi",
          text: "珠峰大本营之旅顺畅而壮丽，每天都被照顾得很好。",
        },
        {
          name: "Rohan Mehta",
          text: "本地经验很强，团队友好，这是我最棒的一次徒步。",
        },
      ],
    },
    featured: {
      eyebrow: "精选产品",
      shadow: "产品",
      title: "热门行程",
      description: "精选线路与透明价格，含完整行程与向导支持。",
    },
  },
};

type HomeCopy = (typeof COPY)["en"];

const WHY_IMAGES = [
  "/gallery/image9.jpeg",
  "/gallery/image11.jpeg",
  "/gallery/image13.jpeg",
  "/backgrounds/bg9.jpeg",
];

const WHY_ICONS = [Mountain, ShieldCheck, Users];

function WhyChooseUs({ copy }: { copy: HomeCopy["why"] }) {
  return (
    <section>
      <SectionHead {...copy} />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[360px] md:h-[440px]">
          <div className="why-slide-track">
            {/* The first photo repeats at the end so the loop has no visible jump. */}
            {[...WHY_IMAGES, WHY_IMAGES[0]].map((src, index) => (
              <div key={index} className="why-slide-image">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <ul className="flex flex-col justify-center divide-y divide-white/10">
          {copy.points.map((point, index) => {
            const Icon = WHY_ICONS[index];
            return (
              <li key={point.title} className="flex gap-4 py-6 first:pt-0 last:pb-0">
                <Icon className="mt-0.5 size-5 shrink-0 text-brand" />
                <div>
                  <h3 className="font-medium">{point.title}</h3>
                  <p className="mt-1 text-muted-foreground">{point.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Testimonials({ copy }: { copy: HomeCopy["testimonials"] }) {
  const { comments } = copy;

  return (
    <section>
      <SectionHead {...copy} />

      <div className="testimonial-marquee">
        <div className="testimonial-track">
          {[...comments, ...comments].map((item, index) => (
            <figure
              key={index}
              // The second half only exists to make the loop seamless.
              aria-hidden={index >= comments.length}
              className="flex w-[260px] shrink-0 flex-col rounded-2xl border border-white/10 bg-card p-5 sm:w-[320px]"
            >
              <div className="flex gap-1" role="img" aria-label="5 / 5">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-zinc-300">
                {item.text}
              </blockquote>
              <figcaption className="mt-auto pt-5 text-sm font-medium">{item.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

async function HeroText({ searchParams }: PageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = COPY[locale];

  return (
    <>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-zinc-200 uppercase backdrop-blur-md sm:mb-8 md:text-xs">
        <span className="size-1.5 rounded-full bg-brand" />
        {copy.heroBadge} {await currentYear()}
      </p>
      <h1 className="text-4xl leading-[1.1] font-black tracking-tight text-white uppercase sm:text-6xl md:text-7xl lg:text-8xl">
        {copy.heroTitleTop}
        <br />
        <span className="bg-linear-to-b from-white to-zinc-500 bg-clip-text text-transparent">
          {copy.heroTitleBottom}
        </span>
      </h1>
      <p className="mt-6 max-w-2xl leading-relaxed text-zinc-200 sm:text-lg">{copy.heroDesc}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
        <Button asChild size="lg">
          <Link href={localePath("/destinations", locale)}>{copy.heroPrimary}</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={localePath("/packages", locale)}>{copy.heroSecondary}</Link>
        </Button>
      </div>
    </>
  );
}

async function HomeSections({ searchParams }: PageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = COPY[locale];
  const packages = await getAllPackages(locale);

  return (
    <>
      <WhyChooseUs copy={copy.why} />
      <section>
        <SectionHead {...copy.featured} />
        <TopPackages packages={packages} locale={locale} />
      </section>
      <Gallery locale={locale} />
      <Testimonials copy={copy.testimonials} />
    </>
  );
}

export default function Home({ searchParams }: PageProps) {
  return (
    <>
      <section className="relative h-[84vh] min-h-[480px] overflow-hidden sm:h-[90vh] sm:min-h-[520px] md:h-screen">
        <HeroBg />
        <div className="relative mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 pt-14 text-center sm:px-6">
          <Suspense fallback={null}>
            <HeroText searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 py-12 sm:px-8 md:gap-28 md:py-20">
        <Suspense fallback={<div className="min-h-svh" />}>
          <HomeSections searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
