"use client";

import L from "leaflet";
import { Info, Maximize, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { MapContainer, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { Button } from "@/components/ui/button";
import { closures } from "@/lib/closures";
import type { Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const COPY = {
  en: {
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Reset map",
    credits: "Map credits",
    wheel: (key: string) => `Hold ${key} and scroll to zoom`,
    touch: "Use two fingers to move the map",
  },
  es: {
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    reset: "Restablecer mapa",
    credits: "Créditos del mapa",
    wheel: (key: string) => `Mantén ${key} y desplázate para ampliar`,
    touch: "Usa dos dedos para mover el mapa",
  },
  zh: {
    zoomIn: "放大",
    zoomOut: "缩小",
    reset: "重置地图",
    credits: "地图来源",
    wheel: (key: string) => `按住 ${key} 并滚动以缩放`,
    touch: "用两根手指移动地图",
  },
};

const KEY = process.env.NEXT_PUBLIC_CARTO_BASEMAP_API_KEY;
const SIZE = 256;

// Metres above sea level to colour: valley green, rock, then snow.
const RAMP: [number, number, number, number][] = [
  [0, 12, 24, 24],
  [1500, 18, 40, 36],
  [3000, 32, 54, 46],
  [4000, 52, 62, 58],
  [5000, 70, 78, 84],
  [5600, 124, 136, 150],
  [6200, 208, 218, 230],
  [8000, 236, 242, 250],
];

function rampColor(metres: number) {
  const upper = RAMP.findIndex(([height]) => height > metres);
  if (upper === 0) return RAMP[0].slice(1);
  if (upper === -1) return RAMP[RAMP.length - 1].slice(1);
  const from = RAMP[upper - 1];
  const to = RAMP[upper];
  const mix = (metres - from[0]) / (to[0] - from[0]);
  return [1, 2, 3].map((channel) => from[channel] + (to[channel] - from[channel]) * mix);
}

// One colour per 10 m, so each tile only has to look colours up.
const PALETTE = Array.from({ length: 900 }, (_, index) => rampColor(index * 10));

/** Turns an elevation tile into shaded relief, lit from the north-west. */
function paintRelief(context: CanvasRenderingContext2D, y: number, z: number) {
  const row = y + 0.5;
  const image = context.getImageData(0, 0, SIZE, SIZE);
  const { data } = image;
  const height = new Float32Array(SIZE * SIZE);
  for (let i = 0; i < height.length; i++) {
    height[i] = data[i * 4] * 256 + data[i * 4 + 1] + data[i * 4 + 2] / 256 - 32768;
  }

  const latitude = Math.atan(Math.sinh(Math.PI * (1 - (2 * row) / 2 ** z)));
  const metresPerPixel = (40075016 * Math.cos(latitude)) / (SIZE * 2 ** z);
  // Slopes flatten out when zoomed out, so exaggerate them there.
  const relief = Math.max(1, 2.6 - (z - 5) * 0.25) / metresPerPixel;

  for (let line = 0; line < SIZE; line++) {
    const up = Math.max(line - 1, 0);
    const down = Math.min(line + 1, SIZE - 1);
    for (let x = 0; x < SIZE; x++) {
      const left = Math.max(x - 1, 0);
      const right = Math.min(x + 1, SIZE - 1);
      const dx =
        ((height[line * SIZE + right] - height[line * SIZE + left]) / (right - left)) * relief;
      const dy = ((height[down * SIZE + x] - height[up * SIZE + x]) / (down - up)) * relief;
      const light = (0.5 * dx + 0.5 * dy + 0.7071) / Math.sqrt(dx * dx + dy * dy + 1);
      const shade = 0.3 + 0.95 * Math.max(light, 0);

      const i = line * SIZE + x;
      const color = PALETTE[Math.min(Math.max(Math.round(height[i] / 10), 0), PALETTE.length - 1)];
      data[i * 4] = color[0] * shade;
      data[i * 4 + 1] = color[1] * shade;
      data[i * 4 + 2] = color[2] * shade;
    }
  }
  context.putImageData(image, 0, 0);
}

// Tiles up to this zoom ship with the site (public/terrain), so the first view is instant.
const LOCAL_ZOOM = 6;

async function loadRelief(z: number, x: number, y: number) {
  const image = new Image();
  image.src = z <= LOCAL_ZOOM ? `/terrain/${z}/${x}/${y}.png` : `/api/terrain/${z}/${x}/${y}`;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context) {
    context.drawImage(image, 0, 0);
    paintRelief(context, y, z);
  }
  return canvas;
}

const overviews = new Map<string, Promise<HTMLCanvasElement>>();

function loadOverview(x: number, y: number) {
  const key = `${x}/${y}`;
  const cached = overviews.get(key);
  if (cached) return cached;
  const overview = loadRelief(LOCAL_ZOOM, x, y);
  overviews.set(key, overview);
  overview.catch(() => overviews.delete(key));
  return overview;
}

class ReliefLayer extends L.GridLayer {
  createTile(coords: L.Coords, done: L.DoneCallback) {
    // Each tile covers 512px of screen, so it is one zoom level lower than the map.
    const z = coords.z - 1;
    const { x, y } = coords;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const context = canvas.getContext("2d");

    let isSharp = false;
    const sharp = loadRelief(z, x, y).then((relief) => {
      isSharp = true;
      context?.drawImage(relief, 0, 0);
    });

    // Until the sharp tile arrives, show the same area enlarged from the overview.
    const scale = 2 ** (z - LOCAL_ZOOM);
    const preview =
      scale > 1
        ? loadOverview(Math.floor(x / scale), Math.floor(y / scale)).then((relief) => {
            const size = SIZE / scale;
            if (isSharp) return;
            context?.drawImage(
              relief,
              (x % scale) * size,
              (y % scale) * size,
              size,
              size,
              0,
              0,
              SIZE,
              SIZE,
            );
          })
        : sharp;

    Promise.any([sharp, preview]).then(
      () => done(undefined, canvas),
      () => done(new Error("Terrain tile failed to load"), canvas),
    );
    return canvas;
  }
}

function Relief() {
  const map = useMap();
  useEffect(() => {
    const layer = new ReliefLayer({
      className: "map-relief",
      tileSize: SIZE * 2,
    }).addTo(map);
    return () => {
      layer.remove();
    };
  }, [map]);
  return null;
}

/** Scrolling past the map moves the page. A hint explains how to move the map instead. */
function Gestures({ locale }: { locale: Locale }) {
  const map = useMap();
  const [hint, setHint] = useState("");
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const container = map.getContainer();
    const copy = COPY[locale];
    let timer = 0;
    const show = (text: string) => {
      setHint(text);
      setIsShown(true);
      clearTimeout(timer);
      timer = window.setTimeout(() => setIsShown(false), 1200);
    };
    const onWheel = (event: WheelEvent) => {
      // Pinching on a trackpad also arrives as Ctrl + wheel.
      if (event.ctrlKey || event.metaKey) return setIsShown(false);
      event.stopPropagation();
      show(copy.wheel(navigator.userAgent.includes("Mac") ? "⌘" : "Ctrl"));
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 1) setIsShown(false);
      else if (L.Browser.mobile) show(copy.touch);
    };
    // Capturing runs before Leaflet's own wheel handler.
    container.addEventListener("wheel", onWheel, { capture: true, passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      clearTimeout(timer);
      container.removeEventListener("wheel", onWheel, { capture: true });
      container.removeEventListener("touchmove", onTouchMove);
    };
  }, [map, locale]);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-[900] grid place-items-center bg-black/50 px-6 text-center text-base font-medium text-white transition-opacity duration-300",
        isShown ? "opacity-100" : "opacity-0",
      )}
    >
      {hint}
    </div>
  );
}

/** The map data's licences require these credits. They fold into a button after a moment. */
function Credits({ locale }: { locale: Locale }) {
  const [isOpen, setIsOpen] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={keepClicks}
      className="absolute right-2 bottom-2 z-[800] flex items-center rounded-md bg-background/80 text-[11px] text-zinc-300"
    >
      {isOpen ? (
        <p className="py-1 pl-2">
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>{" "}
          <a href="https://carto.com/attributions">© CARTO</a>{" "}
          <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
            Terrain: Mapzen
          </a>
        </p>
      ) : null}
      <button
        type="button"
        aria-label={COPY[locale].credits}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="grid size-7 place-items-center rounded-md outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Info className="size-3.5" />
      </button>
    </div>
  );
}

/** Stops clicks on overlays from also reaching the map below. */
function keepClicks(element: HTMLElement | null) {
  if (element) L.DomEvent.disableClickPropagation(element);
}

function Controls({
  bounds,
  onReset,
  locale,
}: {
  bounds: L.LatLngBounds;
  onReset?: () => void;
  locale: Locale;
}) {
  const map = useMap();
  const copy = COPY[locale];
  const actions = [
    { label: copy.zoomIn, Icon: Plus, run: () => map.zoomIn() },
    { label: copy.zoomOut, Icon: Minus, run: () => map.zoomOut() },
    {
      label: copy.reset,
      Icon: Maximize,
      run: () => {
        onReset?.();
        map.flyToBounds(bounds, { ...FIT, duration: 0.8 });
      },
    },
  ];
  return (
    <div
      ref={keepClicks}
      className="absolute top-3 right-3 z-[1000] flex flex-col overflow-hidden rounded-lg border border-white/15 bg-background/85"
    >
      {actions.map(({ label, Icon, run }) => (
        <Button
          key={label}
          variant="ghost"
          size="icon"
          onClick={run}
          aria-label={label}
          title={label}
          className="rounded-none not-last:border-b not-last:border-white/10"
        >
          <Icon />
        </Button>
      ))}
    </div>
  );
}

/** Places that are closed right now, such as a flooded valley. */
function ClosedAreas({ locale }: { locale: Locale }) {
  return closures.map((closure) => (
    <Polyline
      key={closure.id}
      positions={closure.path}
      pathOptions={{ color: "#fb923c", weight: 16, opacity: 0.55 }}
      bubblingMouseEvents={false}
    >
      <Tooltip
        permanent
        // Below the valley on small maps, where the pins to its left are close.
        direction={L.Browser.mobile ? "bottom" : "left"}
        offset={L.Browser.mobile ? [0, 26] : [-12, 0]}
        className="map-label is-closed"
      >
        {closure.copy[locale].label}
      </Tooltip>
    </Polyline>
  ));
}

export const FIT: L.FitBoundsOptions = {
  padding: L.Browser.mobile ? [20, 28] : [48, 48],
  maxZoom: 12,
};

export default function MapBase({
  bounds,
  className,
  locale,
  onReset,
  children,
}: {
  /** What the map shows at first and after a reset. */
  bounds: L.LatLngBounds;
  className?: string;
  locale: Locale;
  onReset?: () => void;
  children: React.ReactNode;
}) {
  // Next keeps visited pages mounted but hidden, and hiding one destroys its Leaflet map.
  // A new key makes React build a fresh map for the next visit.
  const [visit, setVisit] = useState(0);
  useEffect(() => () => setVisit((count) => count + 1), []);

  return (
    <MapContainer
      key={visit}
      bounds={bounds}
      boundsOptions={FIT}
      minZoom={6}
      maxZoom={14}
      zoomSnap={0.25}
      zoomDelta={1}
      zoomControl={false}
      attributionControl={false}
      // On phones one finger scrolls the page; two fingers move and zoom the map.
      dragging={!L.Browser.mobile}
      className={className}
    >
      <Relief />
      <TileLayer
        url={`https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png${KEY ? `?key=${KEY}` : ""}`}
      />
      <ClosedAreas locale={locale} />
      {children}
      <Gestures locale={locale} />
      <Credits locale={locale} />
      <Controls bounds={bounds} onReset={onReset} locale={locale} />
    </MapContainer>
  );
}
