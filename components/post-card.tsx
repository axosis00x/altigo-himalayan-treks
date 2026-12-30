import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/lib/blog";
import { formatLocalDate, localePath, type Locale } from "@/lib/locale";

export const postMeta = (post: BlogPost, locale: Locale) =>
  [post.category, formatLocalDate(post.publishedAt, locale), post.readTime].join(" · ");

export default function PostCard({ post, locale }: { post: BlogPost; locale: Locale }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{postMeta(post, locale)}</p>
      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-balance">
        <Link
          href={localePath(`/blog/${post.slug}`, locale)}
          className="after:absolute after:inset-0 hover:underline hover:underline-offset-4"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
    </article>
  );
}
