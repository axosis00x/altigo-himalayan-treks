import type { ContentSection } from "@/components/dashboard/content-form"
import type { TrekPackage } from "@/lib/packages"

export function packageSections(item?: TrekPackage): ContentSection[] {
  return [
    {
      title: "Details",
      fields: [
        {
          name: "id",
          label: "ID",
          value: item?.id,
          readOnly: Boolean(item),
          placeholder: "langtang-valley",
          hint: item ? "Used in the page address, so it can't change." : "Used in the page address.",
        },
        { name: "name", label: "Name", value: item?.name },
        { name: "duration", label: "Duration", value: item?.duration, placeholder: "12 days" },
        { name: "altitude", label: "Maximum altitude", value: item?.altitude, placeholder: "5,364 m" },
        { name: "difficulty", label: "Difficulty", value: item?.difficulty, placeholder: "Moderate" },
        { name: "idealFor", label: "Ideal for", value: item?.idealFor },
        {
          name: "image",
          label: "Image path",
          value: item?.image ?? "",
          optional: true,
          placeholder: "/gallery/image8.jpeg",
          wide: true,
        },
        { name: "summary", label: "Description", value: item?.summary, rows: 6, wide: true },
      ],
    },
    {
      title: "Price and itinerary",
      fields: [
        {
          name: "pricingLines",
          label: "Prices",
          value: item?.pricing.map((tier) => `${tier.label}|${tier.price}`).join("\n"),
          rows: 4,
          wide: true,
          placeholder: "2-4 Pax|$900 / person",
          hint: "One group size per line, as Label|Price.",
        },
        {
          name: "itineraryLines",
          label: "Itinerary",
          value: item?.itinerary.join("\n"),
          rows: 12,
          wide: true,
          placeholder: "Day 1: Arrive in Kathmandu",
          hint: "One day per line. Days are numbered for you if you leave the number out.",
        },
        {
          name: "includesLines",
          label: "Included",
          value: item?.includes.join("\n"),
          rows: 8,
          hint: "One item per line.",
        },
        {
          name: "excludesLines",
          label: "Not included",
          value: item?.excludes.join("\n"),
          rows: 8,
          hint: "One item per line.",
        },
      ],
    },
  ]
}
