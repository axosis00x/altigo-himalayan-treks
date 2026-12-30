"use client";

import dynamic from "next/dynamic";

// Leaflet needs `window`, so both maps only render in the browser.
const MapPlaceholder = () => (
  <div className="size-full min-h-80 animate-pulse rounded-2xl bg-card" />
);

export const DestMap = dynamic(() => import("@/components/dest-map"), {
  ssr: false,
  loading: MapPlaceholder,
});

export const RouteMap = dynamic(() => import("@/components/route-map"), {
  ssr: false,
  loading: MapPlaceholder,
});
