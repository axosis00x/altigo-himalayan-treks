"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import SectionHead from "@/components/section-head";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Locale } from "@/lib/locale";

const IMAGES = [2, 3, 4, 5, 6, 7, 8, 9, 13, 11].map((id) => `/gallery/image${id}.jpeg`);

const COPY = {
  en: {
    gallery: "Gallery",
    title: "Trail Stories",
    desc: "A quick glimpse of mountain views, trail life, and expedition moments.",
    more: "Show more",
    less: "Show less",
    photo: "Photo",
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
  },
  es: {
    gallery: "Galería",
    title: "Historias del sendero",
    desc: "Una mirada rápida a paisajes, rutas y momentos de expedición.",
    more: "Ver más",
    less: "Ver menos",
    photo: "Foto",
    close: "Cerrar galería",
    previous: "Foto anterior",
    next: "Foto siguiente",
  },
  zh: {
    gallery: "相册",
    title: "徒步故事",
    desc: "快速浏览山景、线路与徒步生活瞬间。",
    more: "查看更多",
    less: "收起",
    photo: "照片",
    close: "关闭相册",
    previous: "上一张",
    next: "下一张",
  },
};

export default function Gallery({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const step = (offset: number) =>
    setActive((index) => ((index ?? 0) + offset + IMAGES.length) % IMAGES.length);

  return (
    <section>
      <SectionHead
        eyebrow={copy.gallery}
        title={copy.title}
        description={copy.desc}
        shadow={copy.gallery}
      />

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
        {IMAGES.slice(0, expanded ? undefined : 6).map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`${copy.photo} ${index + 1}`}
            className="group relative aspect-square overflow-hidden rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring sm:aspect-[4/5] sm:rounded-2xl"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Button variant="outline" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? copy.less : copy.more}
        </Button>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent
          closeLabel={copy.close}
          aria-describedby={undefined}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          className="flex h-[88vh] max-w-[94vw] items-center justify-center border-0 bg-transparent p-0 shadow-none sm:max-w-[94vw]"
        >
          <DialogTitle className="sr-only">{copy.title}</DialogTitle>
          {active !== null ? (
            <Image
              src={IMAGES[active]}
              alt={`${copy.photo} ${active + 1}`}
              fill
              sizes="94vw"
              className="object-contain"
            />
          ) : null}
          <Button
            size="icon"
            onClick={() => step(-1)}
            aria-label={copy.previous}
            className="absolute left-2"
          >
            <ChevronLeft />
          </Button>
          <Button
            size="icon"
            onClick={() => step(1)}
            aria-label={copy.next}
            className="absolute right-2"
          >
            <ChevronRight />
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
