"use client";

import L from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, Polyline, Tooltip, useMap } from "react-leaflet";

import MapBase from "@/components/map-base";
import type { TrailPoint } from "@/lib/destinations";
import type { Locale } from "@/lib/locale";

// The dot sits inside a larger box, so it is easy to hit with a finger.
const stopIcon = (kind: string) =>
  L.divIcon({ className: "map-stop", html: `<span class="${kind}"></span>`, iconSize: [32, 32] });
const ICONS = { stop: stopIcon(""), end: stopIcon("is-end"), active: stopIcon("is-end is-active") };

function FocusStop({ position }: { position?: [number, number] }) {
  const map = useMap();
  const shown = useRef<[number, number] | undefined>(undefined);
  useEffect(() => {
    if (position === shown.current) return;
    shown.current = position;
    if (position) map.flyTo(position, Math.max(map.getZoom(), 11), { duration: 0.8 });
  }, [map, position]);
  return null;
}

/** A single trek, framed to its route. */
export default function RouteMap({
  center,
  zoom,
  trail,
  activeStop,
  onSelectStop,
  locale,
}: {
  center: [number, number];
  zoom: number;
  trail: TrailPoint[];
  activeStop: number | null;
  onSelectStop: (index: number | null) => void;
  locale: Locale;
}) {
  const path = trail.map((point) => point.pos);
  const span = 180 / 2 ** zoom;
  const bounds =
    path.length > 1
      ? L.latLngBounds(path)
      : L.latLngBounds([center[0] - span, center[1] - span], [center[0] + span, center[1] + span]);

  return (
    <MapBase
      bounds={bounds}
      locale={locale}
      onReset={() => onSelectStop(null)}
      className="h-[56vh] min-h-80 w-full rounded-2xl border border-white/10"
    >
      <Polyline positions={path} pathOptions={{ color: "#050505", weight: 8, opacity: 0.6 }} />
      <Polyline positions={path} pathOptions={{ color: "#8dbcf7", weight: 4 }} />
      {trail.map((point, index) => {
        const isActive = index === activeStop;
        const isEnd = index === 0 || index === trail.length - 1;
        // While a stop is picked, only its own label stays open.
        const isLabelled = activeStop === null ? isEnd : isActive;
        return (
          <Marker
            key={`${point.name}-${index}`}
            position={point.pos}
            icon={isActive ? ICONS.active : isEnd ? ICONS.end : ICONS.stop}
            title={point.name}
            zIndexOffset={isActive ? 2000 : isEnd ? 1000 : 0}
            eventHandlers={{ click: () => onSelectStop(isActive ? null : index) }}
          >
            <Tooltip
              // Leaflet reads `permanent` once, when the tooltip is created.
              key={String(isLabelled)}
              permanent={isLabelled}
              direction="top"
              offset={[0, -12]}
              className="map-label"
            >
              {point.name}
            </Tooltip>
          </Marker>
        );
      })}
      <FocusStop position={activeStop === null ? undefined : path[activeStop]} />
    </MapBase>
  );
}
