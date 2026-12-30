import type { ReactNode } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { statusColor, statusLabel, type BookingStatus } from "@/lib/booking"
import { cn } from "@/lib/utils"

export function PageHead({
  title,
  description,
  children,
}: {
  title: string
  description?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </header>
  )
}

export function Panel({
  title,
  description,
  action,
  children,
  flush = false,
}: {
  title?: string
  description?: ReactNode
  action?: ReactNode
  children: ReactNode
  /** Let the content (a table, say) run to the panel's edges. */
  flush?: boolean
}) {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
      {title || action ? (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-5">
          <div className="min-w-0">
            {title ? <h2 className="font-medium">{title}</h2> : null}
            {description ? (
              <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={flush ? "pt-3" : "p-4 sm:p-5"}>{children}</div>
    </section>
  )
}

export function Stats({
  items,
}: {
  items: { label: string; value: ReactNode; hint?: string }[]
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border",
        items.length === 3 ? "sm:grid-cols-3" : "lg:grid-cols-4"
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="bg-card p-4 last:odd:col-span-2 sm:p-5 sm:last:odd:col-span-1">
          <dt className="text-sm text-muted-foreground">{item.label}</dt>
          <dd className="mt-1.5 text-2xl font-semibold tracking-tight">{item.value}</dd>
          {item.hint ? <dd className="mt-1 text-xs text-muted-foreground">{item.hint}</dd> : null}
        </div>
      ))}
    </dl>
  )
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span
        aria-hidden
        className="size-2 rounded-full"
        style={{ backgroundColor: statusColor[status] }}
      />
      {statusLabel[status]}
    </span>
  )
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="px-5 py-14 text-center">
      <p className="font-medium">{title}</p>
      {children ? <div className="mt-1 text-sm text-muted-foreground">{children}</div> : null}
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading">
      <Skeleton className="h-8 w-44" />
      <Skeleton className="h-28 w-full rounded-xl" />
      <Skeleton className="h-80 w-full rounded-xl" />
    </div>
  )
}
