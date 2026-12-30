"use client";

import Link from "next/link";
import { useState } from "react";

import BookButton from "@/components/book-button";
import { FormField } from "@/components/form-field";
import PackageCard, { type PackageSummary } from "@/components/package-card";
import { PageIntro } from "@/components/page-shell";
import SearchField from "@/components/search-field";
import SelectField from "@/components/select-field";
import { Button } from "@/components/ui/button";
import { lowestPrice } from "@/lib/format";
import { getClosure } from "@/lib/closures";
import { localePath, type Locale } from "@/lib/locale";

const COPY = {
  en: {
    eyebrow: "Trek Packages",
    title: "Choose Your Trek Package",
    description: "Open a package to see its full pricing, itinerary, and trip details.",
    search: "Search",
    searchPlaceholder: "Name, route or type of trekker",
    sort: "Sort by",
    recommended: "Recommended",
    priceLow: "Lowest price",
    durationShort: "Shortest trek",
    view: "View",
    book: "Book",
    noResults: "No packages match your search.",
    clear: "Clear search",
    helpTitle: "Not sure which trek suits you?",
    helpDesc: "Tell us your dates, fitness and budget, and we'll suggest a route.",
    plan: "Plan my trek",
    talk: "Talk to us",
  },
  es: {
    eyebrow: "Paquetes",
    title: "Elige tu paquete de trekking",
    description: "Abre un paquete para ver precios, itinerario y detalles completos.",
    search: "Buscar",
    searchPlaceholder: "Nombre, ruta o perfil ideal",
    sort: "Ordenar por",
    recommended: "Recomendado",
    priceLow: "Precio más bajo",
    durationShort: "Duración más corta",
    view: "Ver",
    book: "Reservar",
    noResults: "No hay paquetes que coincidan con tu búsqueda.",
    clear: "Borrar búsqueda",
    helpTitle: "¿No sabes qué ruta elegir?",
    helpDesc: "Cuéntanos tus fechas, condición física y presupuesto, y te sugeriremos una ruta.",
    plan: "Planear mi trekking",
    talk: "Hablar con nosotros",
  },
  zh: {
    eyebrow: "徒步产品",
    title: "选择你的徒步行程",
    description: "打开产品即可查看详细价格、行程与服务内容。",
    search: "搜索",
    searchPlaceholder: "产品名、路线或适合人群",
    sort: "排序",
    recommended: "推荐",
    priceLow: "价格最低",
    durationShort: "行程最短",
    view: "查看",
    book: "预订",
    noResults: "没有匹配的产品。",
    clear: "清除搜索",
    helpTitle: "不确定哪条线路适合你？",
    helpDesc: "告诉我们你的时间、体能与预算，我们为你推荐合适线路。",
    plan: "规划我的行程",
    talk: "联系我们",
  },
};

const days = (duration: string) => Number(duration.match(/\d+/)?.[0] ?? 0);

export default function PackageList({
  packages,
  locale,
  embedded = false,
}: {
  packages: PackageSummary[];
  locale: Locale;
  /** Inside the customer dashboard, where the visitor is already signed in. */
  embedded?: boolean;
}) {
  const copy = COPY[locale];
  const bookingPath = embedded ? "/dashboard/customer/new-booking" : "/booking";
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");

  const needle = query.trim().toLowerCase();
  const shown = packages.filter((item) =>
    [item.name, item.summary, item.idealFor].some((text) => text.toLowerCase().includes(needle)),
  );
  if (sortBy === "price-low") {
    shown.sort((a, b) => lowestPrice(a.pricing) - lowestPrice(b.pricing));
  } else if (sortBy === "duration-short") {
    shown.sort((a, b) => days(a.duration) - days(b.duration));
  }

  return (
    <>
      {embedded ? null : (
        <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      )}

      <div
        className={
          embedded
            ? "grid gap-4 sm:grid-cols-[1fr_14rem]"
            : "mt-10 grid gap-4 sm:grid-cols-[1fr_14rem]"
        }
      >
        <FormField id="search" label={copy.search}>
          <SearchField
            id="search"
            value={query}
            onChange={setQuery}
            placeholder={copy.searchPlaceholder}
          />
        </FormField>
        <SelectField
          id="sort"
          label={copy.sort}
          value={sortBy}
          onValueChange={setSortBy}
          options={[
            { value: "recommended", label: copy.recommended },
            { value: "price-low", label: copy.priceLow },
            { value: "duration-short", label: copy.durationShort },
          ]}
        />
      </div>

      {shown.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((item, index) => {
            const path = localePath(`${bookingPath}?package=${item.id}`, locale);
            return (
              <PackageCard key={item.id} item={item} locale={locale} eager={index < 3}>
                <Button asChild variant="outline">
                  <Link href={localePath(`/packages/${item.id}`, locale)}>{copy.view}</Link>
                </Button>
                {getClosure(item.id) ? null : embedded ? (
                  <Button asChild>
                    <Link href={path}>{copy.book}</Link>
                  </Button>
                ) : (
                  <BookButton bookingPath={path}>{copy.book}</BookButton>
                )}
              </PackageCard>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">{copy.noResults}</p>
          <Button variant="outline" className="mt-5" onClick={() => setQuery("")}>
            {copy.clear}
          </Button>
        </div>
      )}

      <section className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight">{copy.helpTitle}</h2>
          <p className="mt-2 text-muted-foreground">{copy.helpDesc}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={localePath(bookingPath, locale)}>{copy.plan}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={localePath("/contact", locale)}>{copy.talk}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
