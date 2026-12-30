import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import {
  destinations as staticDestinations,
  destinationsById,
  type Destination,
  type TrailPoint,
} from "@/lib/destinations";
import {
  localizeDestination,
  localizeDestinations,
  localizePackage,
  localizePackages,
} from "@/lib/i18n";
import { getClosure } from "@/lib/closures";
import { resolveLocale, type Locale } from "@/lib/locale";
import { trekPackages as staticPackages, trekPackagesById, type TrekPackage } from "@/lib/packages";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function toPricing(value: unknown): { label: string; price: string }[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is Record<string, unknown> => isObject(item))
    .map((item) => ({
      label: typeof item.label === "string" ? item.label : "",
      price: typeof item.price === "string" ? item.price : "",
    }))
    .filter((item) => item.label && item.price);
}

function toLatLngPair(value: unknown): [number, number] | null {
  if (!Array.isArray(value) || value.length !== 2) return null;
  const lat = value[0];
  const lng = value[1];
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  return [lat, lng];
}

function toTrailPoints(value: unknown): TrailPoint[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is Record<string, unknown> => isObject(item))
    .map((item) => {
      const name = typeof item.name === "string" ? item.name : "";
      const pos = toLatLngPair(item.pos);
      return name && pos ? { name, pos } : null;
    })
    .filter((item): item is TrailPoint => item !== null);
}

function mapDbPackageToPackage(
  record: {
    id: string;
    name: string;
    image: string | null;
    duration: string;
    altitude: string;
    difficulty: string;
    idealFor: string;
    summary: string;
    pricing: unknown;
    itinerary: unknown;
    includes: unknown;
    excludes: unknown;
  },
  fallback?: TrekPackage,
): TrekPackage {
  return {
    id: record.id,
    name: record.name,
    image: record.image ?? fallback?.image,
    duration: record.duration,
    altitude: record.altitude,
    difficulty: record.difficulty,
    idealFor: record.idealFor,
    summary: record.summary,
    pricing: toPricing(record.pricing).length
      ? toPricing(record.pricing)
      : (fallback?.pricing ?? []),
    itinerary: toStringArray(record.itinerary).length
      ? toStringArray(record.itinerary)
      : (fallback?.itinerary ?? []),
    includes: toStringArray(record.includes).length
      ? toStringArray(record.includes)
      : (fallback?.includes ?? []),
    excludes: toStringArray(record.excludes).length
      ? toStringArray(record.excludes)
      : (fallback?.excludes ?? []),
  };
}

function mapDbDestinationToDestination(
  record: {
    id: string;
    name: string;
    image: string;
    region: string;
    duration: string;
    elevation: string;
    lat: number;
    lng: number;
    desc: string;
    difficulty: string;
    bestSeason: string;
    permits: string;
    mapCenter: unknown;
    mapZoom: number;
    trailCoordinates: unknown;
  },
  fallback?: Destination,
): Destination {
  return {
    id: record.id,
    name: record.name,
    image: record.image,
    region: record.region,
    duration: record.duration,
    elevation: record.elevation,
    lat: record.lat,
    lng: record.lng,
    desc: record.desc,
    difficulty: record.difficulty,
    bestSeason: record.bestSeason,
    permits: record.permits,
    mapCenter: toLatLngPair(record.mapCenter) ?? fallback?.mapCenter ?? [record.lat, record.lng],
    mapZoom: Number.isInteger(record.mapZoom) ? record.mapZoom : (fallback?.mapZoom ?? 9),
    trailCoordinates: toTrailPoints(record.trailCoordinates).length
      ? toTrailPoints(record.trailCoordinates)
      : (fallback?.trailCoordinates ?? []),
  };
}

export const PACKAGES_TAG = "packages";
export const DESTINATIONS_TAG = "destinations";

// Only the database rows are cached. A failed query throws, and thrown errors are
// not cached, so the static fallback below never sticks once the database is back.
async function getPackageRows() {
  "use cache";
  cacheLife("hours");
  cacheTag(PACKAGES_TAG);
  return prisma.package.findMany();
}

async function getDestinationRows() {
  "use cache";
  cacheLife("hours");
  cacheTag(DESTINATIONS_TAG);
  return prisma.destination.findMany();
}

/** Built-in packages, overridden and extended by the ones saved in the dashboard. */
async function loadPackages(): Promise<TrekPackage[]> {
  const merged = new Map(staticPackages.map((item) => [item.id, item]));
  try {
    for (const row of await getPackageRows()) {
      merged.set(row.id, mapDbPackageToPackage(row, trekPackagesById[row.id]));
    }
  } catch (error) {
    console.error("Falling back to built-in packages:", error);
  }
  return [...merged.values()];
}

async function loadDestinations(): Promise<Destination[]> {
  const merged = new Map(staticDestinations.map((item) => [item.id, item]));
  try {
    for (const row of await getDestinationRows()) {
      merged.set(row.id, mapDbDestinationToDestination(row, destinationsById[row.id]));
    }
  } catch (error) {
    console.error("Falling back to built-in destinations:", error);
  }
  return [...merged.values()];
}

const byName = (locale: Locale) => (a: { name: string }, b: { name: string }) =>
  a.name.localeCompare(b.name, locale);

export async function getAllPackages(localeInput?: string | null): Promise<TrekPackage[]> {
  const locale = resolveLocale(localeInput);
  return localizePackages(await loadPackages(), locale).sort(byName(locale));
}

export async function getPackageById(
  id: string,
  localeInput?: string | null,
): Promise<TrekPackage | null> {
  const item = (await loadPackages()).find((entry) => entry.id === id);
  return item ? localizePackage(item, resolveLocale(localeInput)) : null;
}

export async function getAllDestinations(localeInput?: string | null): Promise<Destination[]> {
  const locale = resolveLocale(localeInput);
  return localizeDestinations(await loadDestinations(), locale).sort(byName(locale));
}

export async function getDestinationById(
  id: string,
  localeInput?: string | null,
): Promise<Destination | null> {
  const item = (await loadDestinations()).find((entry) => entry.id === id);
  return item ? localizeDestination(item, resolveLocale(localeInput)) : null;
}

/** What the destination list and its map need. */
export async function getDestinationSummaries(localeInput?: string | null) {
  const items = await getAllDestinations(localeInput);
  return items.map(
    ({
      id,
      name,
      image,
      region,
      duration,
      elevation,
      lat,
      lng,
      desc,
      difficulty,
      bestSeason,
      trailCoordinates,
    }) => ({
      id,
      name,
      image,
      region,
      duration,
      elevation,
      lat,
      lng,
      desc,
      difficulty,
      bestSeason,
      trail: trailCoordinates.map((point) => point.pos),
    }),
  );
}

/** The choices in the booking form. */
export async function getBookingOptions(localeInput?: string | null) {
  const [packages, destinations] = await Promise.all([
    getAllPackages(localeInput),
    getAllDestinations(localeInput),
  ]);
  return {
    packages: packages
      .filter(({ id }) => !getClosure(id))
      .map(({ id, name, pricing }) => ({ id, name, pricing })),
    destinations: destinations
      .filter(({ id }) => !getClosure(id))
      .map(({ id, name }) => ({ id, name })),
  };
}

/** Bookings carry translated names, so every language is checked. */
export async function isClosedTrek(...names: string[]) {
  const lists = await Promise.all(
    (["en", "es", "zh"] as const).flatMap((locale) => [getAllPackages(locale), getAllDestinations(locale)]),
  );
  return lists.flat().some(({ id, name }) => getClosure(id) && names.includes(name));
}
