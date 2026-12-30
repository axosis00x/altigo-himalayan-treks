import type { Locale } from "@/lib/locale";

export type Closure = {
  id: string;
  /** Destination and package IDs that can't be booked. Empty this list to reopen them. */
  treks: string[];
  /** Page with the full story. */
  link: string;
  /** The closed area, drawn on the maps as a wide line. */
  path: [number, number][];
  copy: Record<Locale, { label: string; title: string; description: string }>;
};

export const closures: Closure[] = [
  {
    id: "rasuwa-flood-2026",
    treks: ["langtang-valley"],
    link: "/blog/nepal-flood-2026-trekking-update",
    // Bhote Koshi and Trishuli rivers, Rasuwagadhi to Trishuli Bazaar (OpenStreetMap).
    path: [
      [28.2781, 85.377],
      [28.2698, 85.3774],
      [28.2645, 85.3726],
      [28.2623, 85.3726],
      [28.2579, 85.3656],
      [28.2496, 85.365],
      [28.2424, 85.3582],
      [28.2374, 85.3579],
      [28.2289, 85.361],
      [28.2229, 85.3608],
      [28.2159, 85.3546],
      [28.2059, 85.3548],
      [28.1817, 85.3429],
      [28.165, 85.3422],
      [28.152, 85.3264],
      [28.1451, 85.3132],
      [28.1413, 85.3125],
      [28.1422, 85.3098],
      [28.1407, 85.3075],
      [28.1265, 85.2975],
      [28.1162, 85.2829],
      [28.113, 85.281],
      [28.0961, 85.2608],
      [28.0929, 85.2515],
      [28.0925, 85.2429],
      [28.0894, 85.2319],
      [28.0853, 85.2286],
      [28.0741, 85.2092],
      [28.0703, 85.208],
      [28.0678, 85.2051],
      [28.0619, 85.2077],
      [28.0555, 85.2086],
      [28.0498, 85.2028],
      [28.0452, 85.2008],
      [28.0398, 85.1939],
      [28.0341, 85.1948],
      [28.0278, 85.1932],
      [28.0232, 85.1862],
      [28.0162, 85.1873],
      [28.0129, 85.1842],
      [28.0083, 85.1836],
      [28.0016, 85.1838],
      [27.9968, 85.1862],
      [27.9932, 85.1823],
      [27.99, 85.1829],
      [27.9877, 85.1801],
      [27.9812, 85.1804],
      [27.9714, 85.1843],
      [27.9693, 85.1791],
      [27.9649, 85.1763],
      [27.9626, 85.1698],
      [27.957, 85.1671],
      [27.9548, 85.1619],
      [27.9474, 85.1629],
      [27.9363, 85.1561],
      [27.9324, 85.1552],
      [27.9319, 85.1535],
      [27.934, 85.1511],
      [27.9326, 85.15],
      [27.9286, 85.1489],
      [27.9259, 85.151],
      [27.9223, 85.1509],
      [27.9204, 85.1432],
      [27.9172, 85.1402],
      [27.9162, 85.1357],
    ],
    copy: {
      en: {
        label: "Flooded 26 Aug 2026",
        title: "Unavailable after the 26 August 2026 flood",
        description:
          "The flood destroyed much of the Bhote Koshi–Trishuli valley in Rasuwa, including Syabrubesi, where this trek starts. We aren't taking bookings for it at the moment.",
      },
      es: {
        label: "Inundación 26 ago 2026",
        title: "No disponible tras la inundación del 26 de agosto de 2026",
        description:
          "La inundación destruyó gran parte del valle Bhote Koshi–Trishuli en Rasuwa, incluido Syabrubesi, donde empieza esta ruta. Por ahora no aceptamos reservas.",
      },
      zh: {
        label: "2026年8月26日洪灾区",
        title: "因2026年8月26日洪灾暂停开放",
        description:
          "洪水严重摧毁了拉苏瓦县的博特科西–特里苏里河谷，包括本线路的起点夏布鲁贝西。目前暂不接受预订。",
      },
    },
  },
];

export const getClosure = (trekId: string) =>
  closures.find((closure) => closure.treks.includes(trekId));

export const UNAVAILABLE: Record<Locale, string> = {
  en: "Unavailable",
  es: "No disponible",
  zh: "暂停开放",
};
