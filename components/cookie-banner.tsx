"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { useStored } from "@/hooks/use-stored";

const ONE_YEAR = 60 * 60 * 24 * 365;

const COPY = {
  en: {
    title: "Cookies",
    message:
      "We use essential cookies for core site functions and analytics cookies only with your consent.",
    accept: "Accept all",
    essentialOnly: "Essential only",
    policy: "Privacy Policy",
  },
  es: {
    title: "Cookies",
    message:
      "Usamos cookies esenciales para el sitio y cookies analíticas solo con tu consentimiento.",
    accept: "Aceptar todo",
    essentialOnly: "Solo esenciales",
    policy: "Política de privacidad",
  },
  zh: {
    title: "Cookie",
    message: "为提升浏览体验，我们使用必要 Cookie，并在你同意后启用分析 Cookie。",
    accept: "全部接受",
    essentialOnly: "仅必要",
    policy: "隐私政策",
  },
};

export default function CookieBanner() {
  const { locale, withLang } = useLocale();
  const [consent, setConsent] = useStored("altigo-cookie-consent-v1");
  const copy = COPY[locale];

  // `undefined` means storage hasn't been read yet, so don't flash the banner.
  if (consent !== null) return null;

  const choose = (choice: "accepted" | "essential") => {
    setConsent(choice);
    document.cookie = `altigo_cookie_consent=${choice}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  };

  return (
    <section
      aria-label={copy.title}
      className="fixed inset-x-3 bottom-3 z-[2400] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-white/15 bg-popover p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <p className="text-sm text-muted-foreground">
        {copy.message}{" "}
        <Link href={withLang("/privacy-policy")} className="text-foreground underline underline-offset-4">
          {copy.policy}
        </Link>
      </p>
      <div className="flex shrink-0 gap-2">
        <Button variant="outline" onClick={() => choose("essential")} className="flex-1">
          {copy.essentialOnly}
        </Button>
        <Button onClick={() => choose("accepted")} className="flex-1">
          {copy.accept}
        </Button>
      </div>
    </section>
  );
}
