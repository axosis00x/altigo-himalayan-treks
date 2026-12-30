"use client";

import L from "leaflet";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Marker, Polyline, Tooltip, useMap, useMapEvents } from "react-leaflet";

import MapBase, { FIT } from "@/components/map-base";
import { getClosure } from "@/lib/closures";
import type { Locale } from "@/lib/locale";

export type MapPlace = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  trail: [number, number][];
};

type Highlight = {
  activeId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
};

const PIN_SIZE = 26;
// The extra space at the bottom keeps the route clear of the info card.
const FLY: L.FitBoundsOptions = {
  paddingTopLeft: [48, 56],
  paddingBottomRight: [48, 176],
  maxZoom: 10.5,
  duration: 0.8,
};

const pathOf = (place: MapPlace): [number, number][] =>
  place.trail.length > 1 ? place.trail : [[place.lat, place.lng]];

/** Several treks share a pass or a base camp. Push their pins apart on screen. */
function spreadPins(map: L.Map, places: MapPlace[], zoom: number) {
  const points = places.map((place) => map.project([place.lat, place.lng], zoom));
  const gap = PIN_SIZE + 4;

  for (let round = 0; round < 40; round++) {
    for (let a = 0; a < points.length; a++) {
      for (let b = a + 1; b < points.length; b++) {
        const delta = points[b].subtract(points[a]);
        const distance = Math.hypot(delta.x, delta.y);
        if (distance >= gap) continue;
        // Pins on the same spot have no direction to move in, so give them one.
        const angle = distance ? Math.atan2(delta.y, delta.x) : a + b;
        const push = L.point(Math.cos(angle), Math.sin(angle)).multiplyBy((gap - distance) / 2);
        points[a] = points[a].subtract(push);
        points[b] = points[b].add(push);
      }
    }
  }
  return points.map((point) => map.unproject(point, zoom));
}

function Treks({
  places,
  activeId,
  selectedId,
  onHover,
  onSelect,
  bounds,
}: Highlight & { places: MapPlace[]; selectedId: string | null; bounds: L.LatLngBounds }) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
  });

  const pins = useMemo(() => spreadPins(map, places, zoom), [map, places, zoom]);

  // Move only when the selection changes, not on every hover or filter.
  const shownId = useRef<string | null>(null);
  useEffect(() => {
    if (selectedId === shownId.current) return;
    shownId.current = selectedId;
    const place = places.find((item) => item.id === selectedId);
    if (place) map.flyToBounds(L.latLngBounds(pathOf(place)), FLY);
    else map.flyToBounds(bounds, { ...FIT, duration: 0.8 });
  }, [map, places, selectedId, bounds]);

  return places.map((place, index) => {
    const isActive = place.id === activeId;
    const isDimmed = activeId !== null && !isActive;
    const events = {
      mouseover: () => onHover(place.id),
      mouseout: () => onHover(null),
      click: () => onSelect(place.id),
    };

    return (
      <Fragment key={place.id}>
        <Polyline
          positions={pathOf(place)}
          interactive={false}
          pathOptions={{
            color: "#050505",
            weight: isActive ? 8 : 5,
            opacity: isDimmed ? 0.15 : 0.6,
          }}
        />
        <Polyline
          positions={pathOf(place)}
          interactive={false}
          pathOptions={{
            color: isActive ? "#ffffff" : "#8dbcf7",
            weight: isActive ? 4 : 2.5,
            opacity: isDimmed ? 0.3 : 1,
          }}
        />
        {/* Invisible and wide, so the thin route is easy to hover and tap. */}
        <Polyline
          positions={pathOf(place)}
          eventHandlers={events}
          bubblingMouseEvents={false}
          pathOptions={{ weight: 24, opacity: 0 }}
        />
        <Pin
          number={index + 1}
          name={place.name}
          position={pins[index]}
          isActive={isActive}
          isDimmed={isDimmed}
          isClosed={Boolean(getClosure(place.id))}
          events={events}
        />
      </Fragment>
    );
  });
}

function Pin({
  number,
  name,
  position,
  isActive,
  isDimmed,
  isClosed,
  events,
}: {
  number: number;
  name: string;
  position: L.LatLng;
  isActive: boolean;
  isDimmed: boolean;
  isClosed: boolean;
  events: L.LeafletEventHandlerFnMap;
}) {
  const marker = useRef<L.Marker>(null);
  const icon = useMemo(
    () =>
      L.divIcon({
        className: "map-pin",
        html: `<span>${number}</span>`,
        iconSize: [PIN_SIZE, PIN_SIZE],
      }),
    [number],
  );

  // Swapping the icon would replace the element and drop keyboard focus, so change its class.
  useEffect(() => {
    const element = marker.current?.getElement();
    element?.classList.toggle("is-active", isActive);
    element?.classList.toggle("is-dimmed", isDimmed);
    element?.classList.toggle("is-closed", isClosed);
  }, [isActive, isDimmed, isClosed, icon]);

  return (
    <Marker
      ref={marker}
      position={position}
      title={name}
      icon={icon}
      zIndexOffset={isActive ? 1000 : 0}
      eventHandlers={events}
    >
      {isActive ? (
        <Tooltip permanent direction="top" offset={[0, -18]} className="map-label">
          {name}
        </Tooltip>
      ) : null}
    </Marker>
  );
}

/** Every trek as a route and a pin, numbered like the list beside it. */
export default function DestMap({
  places,
  selectedId,
  className,
  locale,
  ...highlight
}: Highlight & {
  places: MapPlace[];
  selectedId: string | null;
  className?: string;
  locale: Locale;
}) {
  // Keep the first framing while filters change, so the map doesn't jump around.
  const [bounds] = useState(() =>
    places.length ? L.latLngBounds(places.flatMap(pathOf)) : L.latLngBounds([27.6, 82], [29.4, 87]),
  );

  return (
    <MapBase
      bounds={bounds}
      className={className}
      locale={locale}
      onReset={() => highlight.onSelect(null)}
    >
      <Treks places={places} selectedId={selectedId} bounds={bounds} {...highlight} />
    </MapBase>
  );
}
