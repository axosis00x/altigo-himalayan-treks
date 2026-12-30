export const rangeOptions = [
  { value: 7, label: "7 days" },
  { value: 30, label: "30 days" },
  { value: 90, label: "90 days" },
] as const

export type AnalyticsRange = (typeof rangeOptions)[number]["value"]

export const DEFAULT_RANGE: AnalyticsRange = 30
export const MAX_RANGE: AnalyticsRange = 90

export function parseRange(value?: string): AnalyticsRange {
  return rangeOptions.find((option) => String(option.value) === value)?.value ?? DEFAULT_RANGE
}

const DAY_MS = 24 * 60 * 60 * 1000

/** UTC day keys (YYYY-MM-DD) for the last `days` days, oldest first. */
export function lastDays(today: string, days: number) {
  const end = Date.parse(today.slice(0, 10))
  return Array.from({ length: days }, (_, index) =>
    new Date(end - (days - 1 - index) * DAY_MS).toISOString().slice(0, 10)
  )
}

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

export const formatDay = (key: string) => dayFormat.format(new Date(key))
