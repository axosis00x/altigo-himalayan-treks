import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PageShell } from "@/components/page-shell";
import RichText from "@/components/rich-text";
import PostCard, { postMeta } from "@/components/post-card";
import { getAllBlogPosts, getAllBlogSlugs, getBlogPostBySlug } from "@/lib/blog";
import { formatLocalDate, localePath, resolveLocale } from "@/lib/locale";
import { absoluteUrl, jsonLd, languageUrls, SITE_NAME, SITE_URL } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const query = await searchParams;
  const locale = resolveLocale(query.lang);
  const post = getBlogPostBySlug(slug, locale);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = localePath(`/blog/${post.slug}`, locale);
  const image = { url: absoluteUrl(post.image), alt: post.imageAlt || post.title };

  return {
    // Without the site name, so the whole title fits in search results.
    title: { absolute: post.title },
    description: post.seoDescription,
    alternates: { canonical: url, languages: languageUrls(`/blog/${post.slug}`) },
    openGraph: {
      title: post.title,
      description: post.seoDescription,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale],
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.seoDescription,
      images: [image],
    },
  };
}

const OG_LOCALES = { en: "en_US", es: "es_ES", zh: "zh_CN" };

const COPY = {
  en: { back: "Back to blog", updated: "Updated", related: "Keep reading" },
  es: { back: "Volver al blog", updated: "Actualizado", related: "Seguir leyendo" },
  zh: { back: "返回博客", updated: "更新于", related: "继续阅读" },
};

export default async function BlogPostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const locale = resolveLocale((await searchParams).lang);
  const post = getBlogPostBySlug(slug, locale);
  if (!post) notFound();

  const copy = COPY[locale];
  const related = getAllBlogPosts(locale)
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  const url = absoluteUrl(localePath(`/blog/${post.slug}`, locale));
  const publisher = {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.webp") },
  };
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    image: [absoluteUrl(post.image)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher,
    mainEntityOfPage: url,
    inLanguage: locale,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <PageShell className="max-w-5xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />
      <Link
        href={localePath("/blog", locale)}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {copy.back}
      </Link>

      <article lang={locale}>
        <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {postMeta(post, locale)} · {post.author}
          {post.updatedAt === post.publishedAt
            ? null
            : ` · ${copy.updated} ${formatLocalDate(post.updatedAt, locale)}`}
        </p>
        <div className="relative mt-8 aspect-[2/1] overflow-hidden rounded-2xl">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            preload
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
          />
        </div>
        {post.imageAlt ? (
          <p className="mt-3 text-sm text-muted-foreground">{post.imageAlt}</p>
        ) : null}

        <div className="mx-auto mt-12 max-w-2xl">
          <p className="text-xl leading-relaxed">{post.excerpt}</p>
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-zinc-300">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} locale={locale} />
                  </p>
                ))}
                {section.list ? (
                  <ul className="list-disc space-y-2 pl-5 marker:text-brand">
                    {section.list.map((item) => (
                      <li key={item}>
                        <RichText text={item} locale={locale} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <table className="w-full text-left text-sm">
                    <thead className="text-muted-foreground">
                      <tr>
                        {section.table.columns.map((column) => (
                          <th key={column} scope="col" className="pr-4 pb-2 font-medium">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 border-y border-white/10">
                      {section.table.rows.map(([name, ...cells]) => (
                        <tr key={name} className="align-top">
                          <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-foreground">
                            <RichText text={name} locale={locale} />
                          </th>
                          {cells.map((cell) => (
                            <td key={cell} className="py-3">
                              <RichText text={cell} locale={locale} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : null}
                {section.faqs?.map(([question, answer]) => (
                  <div key={question}>
                    <h3 className="font-semibold text-foreground">{question}</h3>
                    <p className="mt-1.5">
                      <RichText text={answer} locale={locale} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {related.length ? (
        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-semibold tracking-tight">{copy.related}</h2>
          <div className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
