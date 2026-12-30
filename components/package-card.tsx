import Image from "next/image";
import type { ReactNode } from "react";

import { getClosure, UNAVAILABLE } from "@/lib/closures";
import { formatUsd, lowestPrice } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import type { TrekPackage } from "@/lib/packages";
import { packageImage } from "@/lib/seo";

const FROM = { en: "From", es: "Desde", zh: "起价" };

/** Just the fields cards and filters need, so itineraries aren't sent to the browser. */
export type PackageSummary = Pick<
  TrekPackage,
  | "id"
  | "name"
  | "image"
  | "duration"
  | "altitude"
  | "difficulty"
  | "idealFor"
  | "summary"
  | "pricing"
>;

export const toPackageSummary = ({
  id,
  name,
  image,
  duration,
  altitude,
  difficulty,
  idealFor,
  summary,
  pricing,
}: TrekPackage): PackageSummary => ({
  id,
  name,
  image,
  duration,
  altitude,
  difficulty,
  idealFor,
  summary,
  pricing,
});

export default function PackageCard({
  item,
  locale,
  badge,
  eager = false,
  children,
}: {
  item: PackageSummary;
  locale: Locale;
  badge?: string;
  /** For cards visible without scrolling. */
  eager?: boolean;
  /** The card's buttons. */
  children: ReactNode;
}) {
  const price = lowestPrice(item.pricing);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card">
      <div className="relative h-52 shrink-0">
        <Image
          src={packageImage(item)}
          alt={item.name}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {getClosure(item.id) ? (
          <p className="absolute top-3 right-3 rounded-md bg-orange-400 px-2 py-1 text-xs font-semibold text-zinc-900">
            {UNAVAILABLE[locale]}
          </p>
        ) : badge ? (
          <p className="absolute top-3 right-3 rounded-md bg-amber-300 px-2 py-1 text-xs font-semibold text-zinc-900">
            {badge}
          </p>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {[item.duration, item.altitude, item.difficulty].join(" · ")}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-300">{item.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          {price > 0 ? (
            <p className="text-sm text-muted-foreground">
              {FROM[locale]}{" "}
              <span className="text-lg font-semibold text-foreground">{formatUsd(price)}</span>
            </p>
          ) : null}
          <div className="flex gap-2">{children}</div>
        </div>
      </div>
    </article>
  );
}
