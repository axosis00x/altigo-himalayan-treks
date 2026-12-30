"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Globe } from "lucide-react";

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { DEFAULT_LOCALE, resolveLocale } from "@/lib/locale";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "zh", label: "中文" },
];

export default function LangSelect({ align }: { align: "start" | "end" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = resolveLocale(searchParams.get("lang"));

  const setLanguage = (next: string) => {
    const params = new URLSearchParams(searchParams);
    if (next === DEFAULT_LOCALE) params.delete("lang");
    else params.set("lang", next);
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <Select value={locale} onValueChange={setLanguage}>
      <SelectTrigger
        className="bg-white/5 px-3.5 text-white hover:bg-white/10 dark:bg-white/5 dark:hover:bg-white/10"
        aria-label="Language"
      >
        <Globe />
        {locale.toUpperCase()}
      </SelectTrigger>
      <SelectContent position="popper" sideOffset={8} align={align} className="z-[2600]">
        {LANGUAGES.map((language) => (
          <SelectItem key={language.value} value={language.value}>
            {language.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
