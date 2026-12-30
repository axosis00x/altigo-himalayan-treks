"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useEffect, useState } from "react";

import { FormField } from "@/components/form-field";
import { DestMap } from "@/components/maps";
import { PageIntro, PageShell } from "@/components/page-shell";
import SearchField from "@/components/search-field";
import SelectField from "@/components/select-field";
import { Button } from "@/components/ui/button";
import { useStored } from "@/hooks/use-stored";
import type { Destination } from "@/lib/destinations";
import { getClosure, UNAVAILABLE } from "@/lib/closures";
import { localePath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export type DestinationSummary = Omit<
  Destination,
  "trailCoordinates" | "mapCenter" | "mapZoom" | "permits"
> & { trail: [number, number][] };

const COPY = {
  en: {
    eyebrow: "Trek Routes",
    title: "Destinations",
    description: "Pick a route on the map or in the list.",
    close: "Close",
    search: "Search",
    searchPlaceholder: "Destination or region",
    difficulty: "Difficulty",
    season: "Season",
    allDifficulties: "Any difficulty",
    moderate: "Moderate",
    challenging: "Challenging",
    allSeasons: "Any season",
    spring: "Spring (Mar–May)",
    autumn: "Autumn (Oct–Nov)",
    lateMonsoon: "Late monsoon (Sep–Nov)",
    favorites: "Favorites",
    addFavorite: "Add to favorites",
    viewInfo: "View info",
    noResults: "No destinations match your filters.",
    clear: "Clear filters",
  },
  es: {
    eyebrow: "Rutas de trekking",
    title: "Destinos",
    description: "Elige una ruta en el mapa o en la lista.",
    close: "Cerrar",
    search: "Buscar",
    searchPlaceholder: "Destino o región",
    difficulty: "Dificultad",
    season: "Temporada",
    allDifficulties: "Cualquier dificultad",
    moderate: "Moderado",
    challenging: "Difícil",
    allSeasons: "Cualquier temporada",
    spring: "Primavera (mar–may)",
    autumn: "Otoño (oct–nov)",
    lateMonsoon: "Posmonzón (sep–nov)",
    favorites: "Favoritos",
    addFavorite: "Añadir a favoritos",
    viewInfo: "Ver info",
    noResults: "Ningún destino coincide con tus filtros.",
    clear: "Quitar filtros",
  },
  zh: {
    eyebrow: "徒步路线",
    title: "目的地",
    description: "在地图或列表中选择一条路线。",
    close: "关闭",
    search: "搜索",
    searchPlaceholder: "目的地或区域",
    difficulty: "难度",
    season: "季节",
    allDifficulties: "全部难度",
    moderate: "中等",
    challenging: "困难",
    allSeasons: "全部季节",
    spring: "春季（3–5月）",
    autumn: "秋季（10–11月）",
    lateMonsoon: "后季风（9–11月）",
    favorites: "收藏",
    addFavorite: "加入收藏",
    viewInfo: "查看详情",
    noResults: "没有匹配的目的地。",
    clear: "清除筛选",
  },
};

const DIFFICULTY: Record<string, RegExp> = {
  all: /./,
  moderate: /moder|easy|f[aá]cil|中等|轻松/i,
  challenging: /challeng|dif[ií]cil|困难|偏难/i,
};

function parseFavorites(raw?: string | null): string[] {
  try {
    const value = JSON.parse(raw ?? "[]");
    return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export default function DestinationList({
  destinations,
  locale,
  embedded = false,
}: {
  destinations: DestinationSummary[];
  locale: Locale;
  embedded?: boolean;
}) {
  const copy = COPY[locale];
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [season, setSeason] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [stored, setStored] = useStored("altigo-favorite-destinations");
  const favorites = parseFavorites(stored);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const needle = query.trim().toLowerCase();
  const shown = destinations.filter(
    (item) =>
      [item.name, item.region].some((text) => text.toLowerCase().includes(needle)) &&
      DIFFICULTY[difficulty].test(item.difficulty) &&
      // Every translation keeps the English month names in this field.
      (season === "all" || item.bestSeason.toLowerCase().includes(season)) &&
      (!favoritesOnly || favorites.includes(item.id)),
  );

  const toggleFavorite = (id: string) =>
    setStored(
      JSON.stringify(
        favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id],
      ),
    );
  const clear = () => {
    setQuery("");
    setDifficulty("all");
    setSeason("all");
    setFavoritesOnly(false);
  };

  // Escape closes the trek picked on the map.
  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  const selected = shown.find((item) => item.id === selectedId);

  const content = (
    <>
      <div
        className={cn(
          "grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_13rem_13rem_auto]",
          !embedded && "mt-8",
        )}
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
          id="difficulty"
          label={copy.difficulty}
          value={difficulty}
          onValueChange={setDifficulty}
          options={[
            { value: "all", label: copy.allDifficulties },
            { value: "moderate", label: copy.moderate },
            { value: "challenging", label: copy.challenging },
          ]}
        />
        <SelectField
          id="season"
          label={copy.season}
          value={season}
          onValueChange={setSeason}
          options={[
            { value: "all", label: copy.allSeasons },
            { value: "mar", label: copy.spring },
            { value: "oct", label: copy.autumn },
            { value: "sep", label: copy.lateMonsoon },
          ]}
        />
        <Button
          variant="outline"
          aria-pressed={favoritesOnly}
          onClick={() => setFavoritesOnly(!favoritesOnly)}
          className={cn("self-end", favoritesOnly && "bg-white/15")}
        >
          <Heart className={cn(favoritesOnly && "fill-current")} />
          {copy.favorites}
          {favorites.length ? ` (${favorites.length})` : ""}
        </Button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 lg:grid lg:grid-cols-[1fr_17rem]">
        <div className="relative h-80 sm:h-[26rem] lg:h-[34rem]">
          <DestMap
            places={shown}
            activeId={hoveredId ?? selected?.id ?? null}
            selectedId={selected?.id ?? null}
            onHover={setHoveredId}
            onSelect={setSelectedId}
            className="size-full"
            locale={locale}
          />
          {selected ? (
            <div className="absolute inset-x-3 bottom-3 z-[1100] flex animate-in gap-4 rounded-xl border border-white/10 bg-background p-3 fade-in-0 slide-in-from-bottom-2 sm:max-w-md">
              <div className="relative w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
                <Image src={selected.image} alt="" fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1 py-1">
                <p className="pr-8 font-semibold">{selected.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {[selected.duration, selected.elevation].join(" · ")}
                </p>
                {getClosure(selected.id) ? (
                  <p className="mt-1 text-sm font-medium text-orange-400">{UNAVAILABLE[locale]}</p>
                ) : null}
                <Button asChild size="sm" className="mt-3">
                  <Link href={localePath(`/destinations/${selected.id}`, locale)}>
                    {copy.viewInfo}
                  </Link>
                </Button>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={copy.close}
                onClick={() => setSelectedId(null)}
                className="absolute top-2 right-2"
              >
                <X />
              </Button>
            </div>
          ) : null}
        </div>

        {/* The key to the numbered pins: a swipeable strip on phones, a list beside the map on desktop. */}
        <ol className="flex overflow-x-auto border-t border-white/10 bg-card lg:block lg:max-h-[34rem] lg:overflow-x-hidden lg:overflow-y-auto lg:border-t-0 lg:border-l">
          {shown.map((item, index) => {
            const isActive = item.id === (hoveredId ?? selected?.id);
            return (
              <li key={item.id} className="w-52 shrink-0 lg:w-auto">
                <button
                  type="button"
                  aria-pressed={item.id === selected?.id}
                  onClick={() => setSelectedId(item.id === selected?.id ? null : item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    "flex h-full w-full items-center gap-3 px-4 py-3 text-left lg:py-2 outline-none focus-visible:bg-white/10",
                    isActive && "bg-white/10",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors",
                      isActive
                        ? "bg-secondary text-white"
                        : getClosure(item.id)
                          ? "bg-orange-400 text-black"
                          : "bg-white text-black",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] leading-snug font-medium">{item.name}</span>
                    {getClosure(item.id) ? (
                      <span className="block text-xs text-orange-400">{UNAVAILABLE[locale]}</span>
                    ) : (
                      <span className="block text-xs text-muted-foreground">{item.duration}</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {shown.length ? (
        <ul className="mt-6 grid gap-5 lg:grid-cols-2">
          {shown.map((item, index) => {
            const isFavorite = favorites.includes(item.id);
            return (
              <li
                key={item.id}
                className="group relative grid overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-white/25 sm:grid-cols-[12rem_1fr]"
              >
                <div className="relative h-44 overflow-hidden sm:h-full sm:min-h-52">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    loading={index < 2 ? "eager" : "lazy"}
                    sizes="(min-width: 640px) 192px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Matches the pin on the map. */}
                  <span className="absolute top-3 left-3 grid size-7 place-items-center rounded-full bg-white text-xs font-bold text-black">
                    {index + 1}
                  </span>
                  {getClosure(item.id) ? (
                    <span className="absolute bottom-3 left-3 rounded-md bg-orange-400 px-2 py-1 text-xs font-semibold text-black">
                      {UNAVAILABLE[locale]}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-col p-5">
                  <h2 className="pr-10 text-xl font-semibold tracking-tight text-balance">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[item.duration, item.elevation, item.difficulty].join(" · ")}
                  </p>
                  <p className="mt-3 mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                  <Button asChild className="mt-auto self-start">
                    <Link href={localePath(`/destinations/${item.id}`, locale)}>
                      {copy.viewInfo}
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`${copy.addFavorite}: ${item.name}`}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3 right-3"
                  >
                    <Heart className={cn(isFavorite && "fill-secondary text-secondary")} />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">{copy.noResults}</p>
          <Button variant="outline" className="mt-5" onClick={clear}>
            {copy.clear}
          </Button>
        </div>
      )}
    </>
  );

  if (embedded) return content;
  return (
    <PageShell>
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      {content}
    </PageShell>
  );
}
