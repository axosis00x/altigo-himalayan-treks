"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { statusColor, statusLabel, type BookingStatus } from "@/lib/booking"

export type StatusFilterValue = "ALL" | BookingStatus

export const STATUSES: BookingStatus[] = ["APPROVED", "PENDING", "REJECTED"]

/** Status picker with counts. It doubles as the legend for the bookings chart. */
export function StatusFilter({
  bookings,
  value,
  onChange,
}: {
  bookings: { status: BookingStatus }[]
  value: StatusFilterValue
  onChange: (value: StatusFilterValue) => void
}) {
  const count = (status: BookingStatus) =>
    bookings.filter((booking) => booking.status === status).length

  return (
    <ToggleGroup
      type="single"
      size="sm"
      spacing={1}
      value={value}
      onValueChange={(next) => next && onChange(next as StatusFilterValue)}
      aria-label="Filter by status"
      className="flex-wrap"
    >
      <ToggleGroupItem value="ALL">
        All <span className="text-muted-foreground tabular-nums">{bookings.length}</span>
      </ToggleGroupItem>
      {STATUSES.map((status) => (
        <ToggleGroupItem key={status} value={status}>
          <span
            aria-hidden
            className="size-2 rounded-full"
            style={{ backgroundColor: statusColor[status] }}
          />
          {statusLabel[status]}
          <span className="text-muted-foreground tabular-nums">{count(status)}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
