"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";

const LABEL = { en: "Guide", es: "Guía", zh: "指南" };

export default function GuideFloat() {
  const { locale, withLang } = useLocale();
  const pathname = usePathname();

  // It would cover the booking form and price panel, and is pointless on the guide itself.
  if (/^\/(guide|booking|packages\/.+)$/.test(pathname)) return null;

  return (
    <Button asChild size="icon-lg" className="fixed right-5 bottom-5 z-[220] shadow-lg">
      <Link href={withLang("/guide")} aria-label={LABEL[locale]} title={LABEL[locale]}>
        <BookOpen />
      </Link>
    </Button>
  );
}
