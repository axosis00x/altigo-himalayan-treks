import type { ContentSection } from "@/components/dashboard/content-form"
import type { Destination } from "@/lib/destinations"

export function destinationSections(item?: Destination): ContentSection[] {
  return [
    {
      title: "Details",
      fields: [
        {
          name: "id",
          label: "ID",
          value: item?.id,
          readOnly: Boolean(item),
          placeholder: "upper-mustang",
          hint: item ? "Used in the page address, so it can't change." : "Used in the page address.",
        },
        { name: "name", label: "Name", value: item?.name },
        { name: "region", label: "Region", value: item?.region },
        { name: "duration", label: "Duration", value: item?.duration, placeholder: "14 days" },
        { name: "elevation", label: "Elevation", value: item?.elevation, placeholder: "3,840 m" },
        { name: "difficulty", label: "Difficulty", value: item?.difficulty, placeholder: "Moderate" },
        { name: "bestSeason", label: "Best season", value: item?.bestSeason },
        { name: "permits", label: "Permits", value: item?.permits },
        {
          name: "image",
          label: "Image path",
          value: item?.image,
          placeholder: "/upper-mustang/lomanthang.jpg",
          wide: true,
        },
        { name: "desc", label: "Description", value: item?.desc, rows: 6, wide: true },
      ],
    },
    {
      title: "Map",
      fields: [
        { name: "lat", label: "Pin latitude", type: "number", value: item?.lat },
        { name: "lng", label: "Pin longitude", type: "number", value: item?.lng },
        { name: "mapCenterLat", label: "Map centre latitude", type: "number", value: item?.mapCenter[0] },
        { name: "mapCenterLng", label: "Map centre longitude", type: "number", value: item?.mapCenter[1] },
        { name: "mapZoom", label: "Zoom", type: "number", value: item?.mapZoom ?? 9, hint: "Centre and zoom are only used until there are two trail points. After that the map frames the route." },
        {
          name: "trailLines",
          label: "Trail points",
          value: item?.trailCoordinates
            .map((point) => `${point.name}|${point.pos[0]}|${point.pos[1]}`)
            .join("\n"),
          rows: 10,
          wide: true,
          placeholder: "Kagbeni|28.841|83.771",
          hint: "One stop per line in walking order, as Name|latitude|longitude.",
        },
      ],
    },
  ]
}
