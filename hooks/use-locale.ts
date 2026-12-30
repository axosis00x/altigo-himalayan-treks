import { useSearchParams } from "next/navigation"

import { localePath, resolveLocale } from "@/lib/locale"

/** The language from `?lang=`, and a helper that keeps it on internal links. */
export function useLocale() {
  const locale = resolveLocale(useSearchParams().get("lang"))
  return { locale, withLang: (path: string) => localePath(path, locale) }
}
