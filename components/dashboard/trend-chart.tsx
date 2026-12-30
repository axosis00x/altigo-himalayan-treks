"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { statusColor, statusLabel, type BookingStatus } from "@/lib/booking"

export type TrendDay = { label: string } & Record<BookingStatus, number>

const config = {
  APPROVED: { label: statusLabel.APPROVED, color: statusColor.APPROVED },
  PENDING: { label: statusLabel.PENDING, color: statusColor.PENDING },
  REJECTED: { label: statusLabel.REJECTED, color: statusColor.REJECTED },
} satisfies ChartConfig

export default function TrendChart({
  data,
  statuses,
}: {
  data: TrendDay[]
  statuses: BookingStatus[]
}) {
  return (
    <ChartContainer config={config} className="aspect-auto h-60 w-full">
      <BarChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={32} />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
        <ChartTooltip content={<ChartTooltipContent />} />
        {statuses.map((status) => (
          <Bar
            key={status}
            dataKey={status}
            stackId="status"
            fill={statusColor[status]}
            // A surface-coloured edge separates stacked segments.
            stroke="var(--card)"
            strokeWidth={1}
            maxBarSize={24}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ChartContainer>
  )
}
