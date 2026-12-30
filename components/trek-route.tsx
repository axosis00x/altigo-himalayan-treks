"use client";

import { useState } from "react";

import { RouteMap } from "@/components/maps";
import type { TrailPoint } from "@/lib/destinations";
import type { Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

/** The route map with its stops listed below. Picking a stop shows it on the map. */
export default function TrekRoute({
  title,
  trail,
  ...map
}: {
  title: string;
  center: [number, number];
  zoom: number;
  trail: TrailPoint[];
  locale: Locale;
}) {
  const [stop, setStop] = useState<number | null>(null);

  return (
    <>
      <RouteMap trail={trail} activeStop={stop} onSelectStop={setStop} {...map} />
      {trail.length ? (
        <>
          <h2 className="mt-5 text-sm font-medium">{title}</h2>
          <ol className="mt-3 flex flex-wrap gap-2">
            {trail.map((point, index) => (
              <li key={`${point.name}-${index}`}>
                <button
                  type="button"
                  aria-pressed={stop === index}
                  onClick={() => setStop(stop === index ? null : index)}
                  className={cn(
                    "flex h-9 items-center gap-2 rounded-lg border px-3 text-sm transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                    stop === index
                      ? "border-secondary bg-secondary text-white"
                      : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10",
                  )}
                >
                  <span className="text-xs tabular-nums opacity-60">{index + 1}</span>
                  {point.name}
                </button>
              </li>
            ))}
          </ol>
        </>
      ) : null}
    </>
  );
}
