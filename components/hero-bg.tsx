"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const IMAGES = [1, 2, 3, 4, 5, 6, 7].map((number) => `/backgrounds/bg${number}.jpeg`);

export default function HeroBg() {
  const [step, setStep] = useState(0);
  const current = step % IMAGES.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((value) => value + 1), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 bg-black">
      {/* Each photo is requested one step before it is shown, not all seven at once. */}
      {IMAGES.slice(0, step === 0 ? 1 : step + 2).map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          preload={index === 0}
          fetchPriority={index === 0 ? "high" : "low"}
          loading={index === 0 ? undefined : "eager"}
          className={cn(
            "object-cover brightness-[0.55] transition-opacity duration-2000 ease-in-out",
            index === current ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-background" />
    </div>
  );
}
