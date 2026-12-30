"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useState } from "react"

import { BookingsTable, type BookingRow } from "@/components/dashboard/bookings-table"
import { Empty, PageHead, Panel, Stats } from "@/components/dashboard/page-ui"
import {
  StatusFilter,
  STATUSES,
  type StatusFilterValue,
} from "@/components/dashboard/status-filter"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  DEFAULT_RANGE,
  formatDay,
  lastDays,
  rangeOptions,
  type AnalyticsRange,
} from "@/lib/analytics"
import { formatUsd } from "@/lib/format"

const TrendChart = dynamic(() => import("@/components/dashboard/trend-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-60 w-full" />,
})

export function Analytics({
  bookings,
  today,
  initialRange,
  initialStatus,
}: {
  bookings: BookingRow[]
  /** ISO time from the server, so both renders agree on the day boundaries. */
  today: string
  initialRange: AnalyticsRange
  initialStatus: StatusFilterValue
}) {
  const [range, setRange] = useState(initialRange)
  const [status, setStatus] = useState(initialStatus)

  const days = lastDays(today, range)
  const inRange = bookings.filter((booking) => booking.createdAt.slice(0, 10) >= days[0])
  const shown = status === "ALL" ? inRange : inRange.filter((booking) => booking.status === status)

  const approved = inRange.filter((booking) => booking.status === "APPROVED")
  const pending = inRange.filter((booking) => booking.status === "PENDING")
  const approvedValue = approved.reduce((total, booking) => total + (booking.amount ?? 0), 0)

  const byDay = new Map(
    days.map((key) => [key, { label: formatDay(key), APPROVED: 0, PENDING: 0, REJECTED: 0 }])
  )
  for (const booking of shown) {
    const day = byDay.get(booking.createdAt.slice(0, 10))
    if (day) day[booking.status] += 1
  }

  const updateView = (nextRange: AnalyticsRange, nextStatus: StatusFilterValue) => {
    setRange(nextRange)
    setStatus(nextStatus)

    const params = new URLSearchParams()
    if (nextRange !== DEFAULT_RANGE) params.set("range", String(nextRange))
    if (nextStatus !== "ALL") params.set("segment", nextStatus.toLowerCase())
    const query = params.toString()
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname)
  }

  return (
    <div className="space-y-6">
      <PageHead title="Overview">
        <ToggleGroup
          type="single"
          variant="outline"
          value={String(range)}
          onValueChange={(next) => next && updateView(Number(next) as AnalyticsRange, status)}
          aria-label="Time range"
        >
          {rangeOptions.map((option) => (
            <ToggleGroupItem key={option.value} value={String(option.value)}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </PageHead>

      <Stats
        items={[
          { label: "Requests", value: inRange.length },
          { label: "Awaiting a decision", value: pending.length },
          {
            label: "Approval rate",
            value: inRange.length
              ? `${Math.round((approved.length / inRange.length) * 100)}%`
              : "–",
            hint: `${approved.length} of ${inRange.length} requests`,
          },
          { label: "Approved value", value: formatUsd(approvedValue) },
        ]}
      />

      <Panel
        title="Requests per day"
        action={
          <StatusFilter
            bookings={inRange}
            value={status}
            onChange={(next) => updateView(range, next)}
          />
        }
      >
        <TrendChart
          data={[...byDay.values()]}
          statuses={status === "ALL" ? STATUSES : [status]}
        />
      </Panel>

      <Panel
        flush
        title="Latest requests"
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/admin/customers">All bookings</Link>
          </Button>
        }
      >
        {shown.length ? (
          <BookingsTable rows={shown.slice(0, 8)} />
        ) : (
          <Empty title="No requests in this view">Try a longer range or another status.</Empty>
        )}
      </Panel>
    </div>
  )
}
