import { localePath, type Locale } from "@/lib/locale";

export const SITE_URL = "https://altigohimalayantreks.com";
export const SITE_NAME = "Altigo Himalayan Treks";
export const SITE_EMAIL = "info@altigohimalayantreks.com";
export const SITE_PHONE = "+9779707921000";

export const SOCIAL_LINKS = [
  "https://www.facebook.com/profile.php?id=61584054197541",
  "https://www.instagram.com/altigohimalayantreksofficial/",
  "https://wa.me/9779707921000",
];

export const DEFAULT_OG_IMAGE_PATH = "/backgrounds/bg9.jpeg";

const packageImageById: Record<string, string> = {
  "langtang-valley": "/gallery/image8.jpeg",
  "annapurna-circuit": "/abc/8.jpg",
  "annapurna-semi-circuit": "/abc/6.jpg",
  "everest-gokyo-cho-la": "/ebc/8.jpg",
  "lower-dolpo-trek": "/backgrounds/bg9.jpeg",
  "nar-phu-valley-jomsom": "/backgrounds/bg4.jpeg",
  "sacred-valley-ruby-valley": "/backgrounds/bg7.jpeg",
  "everest-base-camp": "/ebc/9.jpg",
  "poon-hill": "/gallery/image7.jpeg",
  "upper-mustang": "/upper-mustang/lomanthang.jpg",
};

/** The image saved in the dashboard, else the built-in photo for that trek. */
export const packageImage = (item: { id: string; image?: string | null }) =>
  item.image || packageImageById[item.id] || "/backgrounds/bg8.jpeg";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** JSON for an inline script tag. Escaping "<" stops saved text from closing the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Each language has its own URL, so search engines can offer the right one. */
export const languageUrls = (path: string) => {
  const url = (locale: Locale) => absoluteUrl(localePath(path, locale));
  return { en: url("en"), es: url("es"), zh: url("zh"), "x-default": url("en") };
};
