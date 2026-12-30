import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageIntro, PageShell } from "@/components/page-shell";
import PostCard, { postMeta } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { getAllBlogPosts, getFeaturedBlogPost } from "@/lib/blog";
import { localePath, resolveLocale } from "@/lib/locale";
import { SITE_NAME } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const query = await searchParams;
  const locale = resolveLocale(query.lang);

  const copy =
    locale === "zh"
      ? {
          title: "徒步博客",
          description: "阅读 Altigo Himalayan Treks 的尼泊尔徒步文章，了解路线选择、季节、许可、安全与行程规划。",
        }
      : locale === "es"
        ? {
            title: "Blog de Trekking en Nepal",
            description: "Lee artículos de Altigo Himalayan Treks sobre rutas, temporadas, permisos, seguridad y planificación para Nepal.",
          }
        : {
            title: "Nepal Trek Blog",
            description:
              "Read trekking articles from Altigo Himalayan Treks on routes, seasons, permits, safety, and practical planning for Nepal adventures.",
          };

  return {
    title: copy.title,
    description: copy.description,
    openGraph: {
      title: `${SITE_NAME} | ${copy.title}`,
      description: copy.description,
      url: "/blog",
      type: "website",
    },
  };
}

const COPY = {
  en: {
    eyebrow: "Altigo Journal",
    title: "Nepal trekking stories and planning notes",
    description:
      "Practical articles on route selection, seasons, permits, logistics, and altitude safety for trekkers planning Nepal the smart way.",
    latest: "Latest articles",
    readArticle: "Read article",
  },
  es: {
    eyebrow: "Altigo Journal",
    title: "Blog de trekking en Nepal",
    description:
      "Artículos prácticos sobre selección de rutas, temporadas, logística y seguridad en altura para viajar mejor preparado.",
    latest: "Últimos artículos",
    readArticle: "Leer artículo",
  },
  zh: {
    eyebrow: "Altigo Journal",
    title: "尼泊尔徒步博客",
    description: "围绕路线选择、季节判断、后勤准备与高海拔安全，整理真正对出发有帮助的内容。",
    latest: "最新文章",
    readArticle: "阅读文章",
  },
};

export default async function BlogPage({ searchParams }: PageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = COPY[locale];
  const featured = getFeaturedBlogPost(locale);
  const posts = getAllBlogPosts(locale).filter((post) => post.slug !== featured?.slug);

  return (
    <PageShell>
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      {featured ? (
        <article className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src={featured.image}
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{postMeta(featured, locale)}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
              {featured.title}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            <Button asChild className="mt-6">
              <Link href={localePath(`/blog/${featured.slug}`, locale)}>{copy.readArticle}</Link>
            </Button>
          </div>
        </article>
      ) : null}

      <h2 className="mt-20 text-2xl font-semibold tracking-tight">{copy.latest}</h2>
      <div className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>
    </PageShell>
  );
}
