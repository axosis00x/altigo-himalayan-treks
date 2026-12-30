import Link from "next/link";

import { localePath, type Locale } from "@/lib/locale";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/;

/** Text with [label](url) links. Links inside the site keep the reader's language. */
export default function RichText({ text, locale }: { text: string; locale: Locale }) {
  // Splitting on a pattern with two groups gives: text, label, url, text, label, url, …
  return text.split(new RegExp(LINK, "g")).map((part, index, parts) => {
    if (index % 3 === 0) return part;
    if (index % 3 === 2) return null;
    const href = parts[index + 1];
    const className =
      "text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand";
    return href.startsWith("/") ? (
      <Link key={index} href={localePath(href, locale)} className={className}>
        {part}
      </Link>
    ) : (
      <a key={index} href={href} target="_blank" rel="noopener" className={className}>
        {part}
      </a>
    );
  });
}
