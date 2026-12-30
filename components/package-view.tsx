import Image from "next/image";
import Link from "next/link";
import { Check, X } from "lucide-react";

import BookButton from "@/components/book-button";
import ClosureNotice from "@/components/closure-notice";
import SectionTabs from "@/components/section-tabs";
import { Button } from "@/components/ui/button";
import { getClosure, UNAVAILABLE } from "@/lib/closures";
import { parsePrice } from "@/lib/format";
import { localePath, type Locale } from "@/lib/locale";
import type { TrekPackage } from "@/lib/packages";
import { packageImage } from "@/lib/seo";

const imagePool = [
  "/backgrounds/bg2.jpeg",
  "/backgrounds/bg4.jpeg",
  "/backgrounds/bg6.jpeg",
  "/gallery/image3.jpeg",
  "/gallery/image6.jpeg",
];

const itineraryImageByPackage: Record<string, string[]> = {
  "langtang-valley": [
    "/gallery/image8.jpeg",
    "/gallery/image6.jpeg",
    "/gallery/image5.jpeg",
    "/gallery/image4.jpeg",
    "/gallery/image3.jpeg",
    "/gallery/image9.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg2.jpeg",
  ],
  "annapurna-circuit": [
    "/abc/1.jpg",
    "/abc/2.jpg",
    "/abc/3.jpg",
    "/abc/4.jpg",
    "/abc/5.jpg",
    "/abc/6.jpg",
    "/abc/7.jpg",
    "/abc/8.jpg",
    "/abc/9.jpg",
    "/abc/10.jpg",
  ],
  "annapurna-semi-circuit": [
    "/abc/1.jpg",
    "/abc/3.jpg",
    "/abc/4.jpg",
    "/abc/5.jpg",
    "/abc/6.jpg",
    "/abc/7.jpg",
    "/abc/8.jpg",
    "/abc/9.jpg",
  ],
  "everest-gokyo-cho-la": [
    "/ebc/1.jpg",
    "/ebc/2.jpg",
    "/ebc/3.jpg",
    "/ebc/4.jpg",
    "/ebc/5.jpg",
    "/ebc/6.jpg",
    "/ebc/7.jpg",
    "/ebc/8.jpg",
    "/ebc/9.jpg",
  ],
  "lower-dolpo-trek": [
    "/backgrounds/bg2.jpeg",
    "/backgrounds/bg3.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg7.jpeg",
    "/backgrounds/bg8.jpeg",
    "/backgrounds/bg9.jpeg",
    "/gallery/image3.jpeg",
    "/gallery/image6.jpeg",
    "/gallery/image9.jpeg",
    "/gallery/image11.jpeg",
  ],
  "nar-phu-valley-jomsom": [
    "/backgrounds/bg2.jpeg",
    "/backgrounds/bg3.jpeg",
    "/backgrounds/bg4.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg6.jpeg",
    "/backgrounds/bg7.jpeg",
    "/backgrounds/bg8.jpeg",
    "/backgrounds/bg9.jpeg",
    "/gallery/image2.jpeg",
    "/gallery/image4.jpeg",
  ],
  "sacred-valley-ruby-valley": [
    "/backgrounds/bg2.jpeg",
    "/backgrounds/bg4.jpeg",
    "/backgrounds/bg5.jpeg",
    "/backgrounds/bg7.jpeg",
    "/backgrounds/bg8.jpeg",
    "/gallery/image2.jpeg",
    "/gallery/image3.jpeg",
    "/gallery/image4.jpeg",
    "/gallery/image6.jpeg",
    "/gallery/image9.jpeg",
  ],
  "everest-base-camp": [
    "/ebc/1.jpg",
    "/ebc/2.jpg",
    "/ebc/3.jpg",
    "/ebc/4.jpg",
    "/ebc/5.jpg",
    "/ebc/6.jpg",
    "/ebc/7.jpg",
    "/ebc/8.jpg",
    "/ebc/9.jpg",
  ],
  "upper-mustang": [
    "/upper-mustang/ktm-pokhara.jpg",
    "/upper-mustang/jomsom.jpg",
    "/upper-mustang/kagbeni.jpg",
    "/upper-mustang/chele.png",
    "/upper-mustang/ghami.jpg",
    "/upper-mustang/tsarang.jpg",
    "/upper-mustang/lomanthang.jpg",
    "/upper-mustang/geling.jpg",
    "/upper-mustang/chuksang.jpg",
  ],
};

function inferItineraryMeta(text: string) {
  const lower = text.toLowerCase();
  const isChinese = /[\u4e00-\u9fff]/.test(text);

  const hasFlight = /fly|flight/i.test(lower) || /航班|飞行|乘机|飞往/.test(text);
  const hasDrive =
    /drive|jeep|bus|transfer|return/i.test(lower) ||
    /车程|乘车|巴士|大巴|越野车|包车|转车|公路|行车|返回/.test(text);
  const hasAcclimatization =
    /acclimatization|rest|recovery/i.test(lower) || /适应|休整|休息|调整|适应日/.test(text);
  const hasHighSection =
    /pass|base camp|summit/i.test(lower) || /垭口|大本营|峰顶|观景台|观景点|日出/.test(text);
  const hasDescend = /descend|down/i.test(lower) || /下撤|下降|下山|下行|回撤/.test(text);

  if (hasFlight) {
    return isChinese
      ? {
          hours: "交通 2-4 小时",
          terrain: "航班 + 转场",
          focus: "天气窗口与衔接",
          detail: "当日以交通衔接为主，请预留机场与行李时间，保持轻装状态为徒步热身。",
        }
      : {
          hours: "2-4 hrs travel",
          terrain: "Flight + transfer day",
          focus: "Weather window and logistics",
          detail:
            "Expect a shorter active day focused on transport coordination, check-ins, and light movement to stay fresh for the trail ahead.",
        };
  }

  if (hasDrive) {
    return isChinese
      ? {
          hours: "交通 5-8 小时",
          terrain: "公路转场",
          focus: "节奏与休整",
          detail: "行车时间较长，途中会安排休息与餐点，注意补水与保暖以减少疲劳。",
        }
      : {
          hours: "5-8 hrs travel",
          terrain: "Road transfer segment",
          focus: "Transit comfort and pacing",
          detail:
            "This segment prioritizes efficient route movement with planned breaks for hydration, meals, and reducing travel fatigue before the next trekking block.",
        };
  }

  if (hasAcclimatization) {
    return isChinese
      ? {
          hours: "活动 2-4 小时",
          terrain: "适应日",
          focus: "高海拔适应",
          detail: "以轻装上坡、回落休息为原则，帮助身体适应稀薄空气并降低高反风险。",
        }
      : {
          hours: "2-4 hrs active",
          terrain: "Acclimatization day",
          focus: "Altitude adaptation",
          detail:
            "A lighter schedule with controlled elevation gain and return descent to support oxygen adaptation and lower altitude-related risk.",
        };
  }

  if (hasHighSection) {
    return isChinese
      ? {
          hours: "徒步 6-8 小时",
          terrain: "高海拔路段",
          focus: "早出发与稳步节奏",
          detail: "这是较具挑战的一天，需按向导节奏稳步推进并关注天气变化。",
        }
      : {
          hours: "6-8 hrs trek",
          terrain: "High alpine section",
          focus: "Early start and steady pace",
          detail:
            "This is one of the more demanding days; your guide will manage a conservative pace, frequent checks, and weather-aware timing on exposed terrain.",
        };
  }

  if (hasDescend) {
    return isChinese
      ? {
          hours: "徒步 5-7 小时",
          terrain: "下撤路段",
          focus: "缓解关节压力",
          detail: "整体海拔降低，步伐可稍缓，注意膝盖保护与补给。",
        }
      : {
          hours: "5-7 hrs trek",
          terrain: "Descending trail day",
          focus: "Knee-friendly downhill rhythm",
          detail:
            "The route trends lower in elevation with a smoother pace, helping recovery while maintaining steady progress through villages and valley trails.",
        };
  }

  return isChinese
    ? {
        hours: "徒步 5-7 小时",
        terrain: "山地综合路段",
        focus: "景观与村落体验",
        detail: "均衡的行程强度与观景停靠，向导根据队伍状态调整节奏。",
      }
    : {
        hours: "5-7 hrs trek",
        terrain: "Mixed mountain trail",
        focus: "Scenic route progression",
        detail:
          "A balanced trekking day combining elevation gain, scenic viewpoints, and cultural stops, with guide-led pacing adjusted to the group.",
      };
}

function parseItineraryText(text: string) {
  const withoutDay = text
    .replace(/^Day\s*\d+\s*:\s*/i, "")
    .replace(/^第\s*\d+\s*天[:：]?\s*/i, "")
    .trim();
  const parts = withoutDay.split(/\s[-–—]\s/);
  const route = (parts.shift() || withoutDay).trim();
  const detail = parts.join(" - ").trim();

  return {
    title: route || "Route segment",
    desc:
      detail ||
      "Guided trekking day with balanced pace, planned hydration breaks, and acclimatization-aware progression.",
  };
}

function inferItineraryHighlights(route: string, detail: string) {
  const source = `${route} ${detail}`;
  const isChinese = /[\u4e00-\u9fff]/.test(source);
  const highlights: string[] = [];

  const durationMatch = source.match(
    /(\d+\s*-\s*\d+\s*(?:hour|hours|hrs|小时)|\d+\s*(?:hour|hours|hrs|小时))/i,
  );
  if (durationMatch) {
    const duration = durationMatch[1].replace(/\s+/g, " ").trim();
    highlights.push(isChinese ? `预计时长：${duration}` : `Estimated duration: ${duration}`);
  }

  const altitudeMatches = [...source.matchAll(/(\d{1,2}(?:,\d{3})?|\d{3,4})\s*(?:m|米)/g)].map(
    (match) => Number(match[1].replace(/,/g, "")),
  );
  if (altitudeMatches.length) {
    const maxAltitude = Math.max(...altitudeMatches);
    highlights.push(
      isChinese
        ? `当日最高点：${maxAltitude.toLocaleString()}m`
        : `Highest point of the day: ${maxAltitude.toLocaleString()}m`,
    );
  }

  if (/fly|flight|航班|飞行|乘机|飞往/i.test(source)) {
    highlights.push(
      isChinese
        ? "航班受天气影响，请将证件与必需品随身携带。"
        : "Weather windows can affect departures; keep key documents and essentials accessible.",
    );
  } else if (
    /drive|jeep|bus|transfer|车程|乘车|巴士|大巴|越野车|包车|转车|公路|行车/i.test(source)
  ) {
    highlights.push(
      isChinese
        ? "路况随季节变化，请备好保暖与饮水。"
        : "Road conditions vary by season; keep water and warm layers in your daypack.",
    );
  } else if (/pass|base camp|summit|垭口|大本营|峰顶|观景台|观景点|日出/i.test(source)) {
    highlights.push(
      isChinese
        ? "建议早出发，稳定节奏，注意高海拔反应。"
        : "Start early for safer crossing conditions and maintain a conservative high-altitude pace.",
    );
  } else if (/acclimatization|rest|适应|休整|休息|调整|适应日/i.test(source)) {
    highlights.push(
      isChinese
        ? "适应日以轻装上坡、回落休息为主。"
        : "Use this day for active recovery, hydration, and controlled altitude adaptation.",
    );
  } else {
    highlights.push(
      isChinese
        ? "向导带队稳步前进，保持补水与节奏。"
        : "A steady guided pace with regular hydration and acclimatization checks.",
    );
  }

  if (/(monastery|寺|寺院|修道院)/i.test(source) && highlights.length < 3) {
    highlights.push(
      isChinese
        ? "可安排寺院或文化停留点。"
        : "Opportunity for a cultural stop at monastery sites along the route.",
    );
  } else if (/(lake|湖)/i.test(source) && highlights.length < 3) {
    highlights.push(
      isChinese ? "沿途可见湖景或水域视野。" : "Expect scenic lake viewpoints during this segment.",
    );
  }

  return highlights.slice(0, 3);
}

const COPY = {
  en: {
    tabs: {
      overview: "Overview",
      itinerary: "Itinerary",
      costs: "Costs",
    },
    experience: "The Experience",
    experienceNote:
      "This itinerary is designed to balance scenery, acclimatization, and comfort while keeping the adventure authentic and professionally guided.",
    logisticsTitle: "Smart Logistics",
    logisticsDesc:
      "Transfers, permits, and route transitions are planned to reduce fatigue and maximize trail time.",
    staysTitle: "Better Stays",
    staysDesc:
      "Carefully chosen tea houses and lodges for cleaner stays, better rest, and smoother recovery.",
    dailyItinerary: "Daily Itinerary",
    investment: "Investment",
    priceByGroup: "Price by Group Size",
    included: "Included",
    excluded: "Excluded",
    discountedFrom: "Discounted From",
    startingFrom: "Starting From",
    finalCost: "Final cost depends on group size and selected services.",
    bookNow: "Book Now",
    needCustomization: "Need Customization?",
    customizeDesc: "We can tailor this itinerary to your fitness, schedule, and comfort level.",
    contactSpecialist: "Contact Specialist",
    dayLabel: (day: number) => `Day ${day}`,
  },
  es: {
    tabs: {
      overview: "Resumen",
      itinerary: "Itinerario",
      costs: "Costos",
    },
    experience: "La experiencia",
    experienceNote:
      "Itinerario equilibrado entre paisaje, adaptación y comodidad con guía profesional.",
    logisticsTitle: "Logística eficiente",
    logisticsDesc: "Traslados y permisos coordinados para reducir fatiga y optimizar la ruta.",
    staysTitle: "Mejores alojamientos",
    staysDesc: "Tea houses seleccionadas para descanso cómodo y recuperación más rápida.",
    dailyItinerary: "Itinerario diario",
    investment: "Costos",
    priceByGroup: "Precio por tamaño de grupo",
    included: "Incluye",
    excluded: "No incluye",
    discountedFrom: "Antes",
    startingFrom: "Desde",
    finalCost: "El costo final depende del tamaño del grupo y servicios elegidos.",
    bookNow: "Reservar ahora",
    needCustomization: "¿Necesitas personalización?",
    customizeDesc:
      "Podemos ajustar el itinerario a tu condición física, horario y nivel de confort.",
    contactSpecialist: "Contactar especialista",
    dayLabel: (day: number) => `Día ${day}`,
  },
  zh: {
    tabs: {
      overview: "概览",
      itinerary: "行程",
      costs: "费用",
    },
    experience: "行程亮点",
    experienceNote: "此行程兼顾风景、适应与舒适度，保持专业向导带队与合理节奏。",
    logisticsTitle: "高效后勤",
    logisticsDesc: "交通与许可衔接清晰，减少疲劳并提升徒步效率。",
    staysTitle: "舒适住宿",
    staysDesc: "精选茶馆与旅舍，保证更好的休息与恢复。",
    dailyItinerary: "每日行程",
    investment: "费用",
    priceByGroup: "按人数定价",
    included: "包含",
    excluded: "不含",
    discountedFrom: "原价",
    startingFrom: "起价",
    finalCost: "最终费用取决于人数与服务选择。",
    bookNow: "立即预订",
    needCustomization: "需要定制？",
    customizeDesc: "我们可根据体能、时间与舒适度需求定制行程。",
    contactSpecialist: "联系顾问",
    dayLabel: (day: number) => `第${day}天`,
  },
};

export default function PackageView({ item, locale }: { item: TrekPackage; locale: Locale }) {
  const copy = COPY[locale];
  const bookingPath = localePath(`/booking?package=${item.id}`, locale);
  const isClosed = Boolean(getClosure(item.id));
  const bookLabel = isClosed ? UNAVAILABLE[locale] : copy.bookNow;
  const dayImages = itineraryImageByPackage[item.id] ?? imagePool;

  const byPrice = [...item.pricing].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
  const lowest = byPrice[0]?.price;
  const highest = byPrice.at(-1)?.price;
  const isReduced = Boolean(lowest && highest && parsePrice(highest) > parsePrice(lowest));
  const price = (
    <div>
      <p className="text-sm text-muted-foreground">
        {isReduced ? copy.discountedFrom : copy.startingFrom} {isReduced ? <s>{highest}</s> : null}
      </p>
      <p className="text-2xl font-semibold tracking-tight">{lowest}</p>
    </div>
  );

  return (
    <div className="pb-28 lg:pb-20">
      <div className="relative h-[58vh] min-h-96 md:h-[64vh]">
        <Image
          src={packageImage(item)}
          alt={item.name}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 md:pb-12">
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            {item.name}
          </h1>
          <p className="mt-4 text-zinc-200 sm:text-lg">
            {[item.duration, item.altitude, item.difficulty, item.idealFor].join(" · ")}
          </p>
        </div>
      </div>

      <SectionTabs
        sections={[
          { id: "overview", label: copy.tabs.overview },
          { id: "itinerary", label: copy.tabs.itinerary },
          { id: "costs", label: copy.tabs.costs },
        ]}
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pt-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="space-y-20">
          {isClosed ? <ClosureNotice trekId={item.id} locale={locale} /> : null}
          <section id="overview" data-tab-section className="scroll-mt-36">
            <h2 className="text-3xl font-semibold tracking-tight">{copy.experience}</h2>
            <p className="mt-5 max-w-3xl leading-relaxed whitespace-pre-line text-zinc-300 sm:text-lg">
              {item.summary}
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              {copy.experienceNote}
            </p>
            <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-medium">{copy.logisticsTitle}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {copy.logisticsDesc}
                </p>
              </div>
              <div>
                <h3 className="font-medium">{copy.staysTitle}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {copy.staysDesc}
                </p>
              </div>
            </div>
          </section>

          <section id="itinerary" data-tab-section className="scroll-mt-36">
            <h2 className="text-3xl font-semibold tracking-tight">{copy.dailyItinerary}</h2>
            <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {item.itinerary.map((text, index) => {
                const { title, desc } = parseItineraryText(text);
                const meta = inferItineraryMeta(text);
                return (
                  <li
                    key={index}
                    className="grid gap-5 py-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl sm:aspect-[4/3] sm:self-start">
                      <Image
                        src={dayImages[index % dayImages.length]}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 192px, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{copy.dayLabel(index + 1)}</p>
                      <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {[meta.hours, meta.terrain, meta.focus].join(" · ")}
                      </p>
                      <p className="mt-3 leading-relaxed text-zinc-300">{desc}</p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-brand">
                        {inferItineraryHighlights(title, desc).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section id="costs" data-tab-section className="scroll-mt-36">
            <h2 className="text-3xl font-semibold tracking-tight">{copy.investment}</h2>
            <h3 className="mt-8 font-medium">{copy.priceByGroup}</h3>
            <dl className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {item.pricing.map((tier) => (
                <div key={tier.label} className="flex justify-between py-3">
                  <dt className="text-muted-foreground">{tier.label}</dt>
                  <dd className="font-medium">{tier.price}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <CheckList title={copy.included} items={item.includes} included />
              <CheckList title={copy.excluded} items={item.excludes} />
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="hidden rounded-2xl border border-white/10 bg-card p-6 lg:block">
            {price}
            <p className="mt-2 text-sm text-muted-foreground">{copy.finalCost}</p>
            <BookButton
              bookingPath={bookingPath}
              size="lg"
              className="mt-5 w-full"
              unavailable={isClosed}
            >
              {bookLabel}
            </BookButton>
          </div>
          <div className="lg:mt-6 lg:px-6">
            <h2 className="font-medium">{copy.needCustomization}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{copy.customizeDesc}</p>
            <Button asChild variant="outline" className="mt-4">
              <Link href={localePath("/contact", locale)}>{copy.contactSpecialist}</Link>
            </Button>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[1200] flex items-center justify-between gap-4 border-t border-white/10 bg-background px-5 py-3 lg:hidden">
        {price}
        <BookButton bookingPath={bookingPath} unavailable={isClosed}>
          {bookLabel}
        </BookButton>
      </div>
    </div>
  );
}

function CheckList({
  title,
  items,
  included = false,
}: {
  title: string;
  items: string[];
  included?: boolean;
}) {
  const Icon = included ? Check : X;
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-zinc-300">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Icon
              className={`mt-0.5 size-4 shrink-0 ${included ? "text-emerald-400" : "text-muted-foreground"}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
