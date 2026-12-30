export type Locale = "en" | "zh" | "es";
export const DEFAULT_LOCALE: Locale = "en";

export function resolveLocale(input?: string | null): Locale {
  const normalized = input?.trim().toLowerCase() ?? "";
  if (normalized.startsWith("zh")) return "zh";
  if (normalized.startsWith("es")) return "es";
  return DEFAULT_LOCALE;
}

/** Adds `?lang=` to an internal path, except for the default locale. */
export function localePath(path: string, locale: Locale) {
  if (locale === DEFAULT_LOCALE) return path;
  return `${path}${path.includes("?") ? "&" : "?"}lang=${locale}`;
}

const INTL_LOCALES: Record<Locale, string> = { en: "en-US", es: "es-ES", zh: "zh-CN" };

export function formatLocalDate(value: string | Date, locale: Locale) {
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
}
