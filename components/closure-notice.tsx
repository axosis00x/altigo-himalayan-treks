import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import { getClosure } from "@/lib/closures";
import { localePath, type Locale } from "@/lib/locale";

const MORE = {
  en: "Read the flood update",
  es: "Leer el aviso sobre la inundación",
  zh: "查看洪灾最新情况",
};

/** Explains why a trek can't be booked. Renders nothing for open treks. */
export default function ClosureNotice({ trekId, locale }: { trekId: string; locale: Locale }) {
  const closure = getClosure(trekId);
  if (!closure) return null;
  const copy = closure.copy[locale];

  return (
    <div
      role="note"
      className="flex gap-3 rounded-xl border border-orange-400/40 bg-orange-400/10 p-4 sm:p-5"
    >
      <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-orange-400" />
      <div>
        <p className="font-semibold">{copy.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-zinc-300">{copy.description}</p>
        <Link
          href={localePath(closure.link, locale)}
          className="mt-2 inline-block text-sm font-medium text-orange-300 underline underline-offset-4 hover:text-orange-200"
        >
          {MORE[locale]}
        </Link>
      </div>
    </div>
  );
}
