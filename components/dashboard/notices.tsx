"use client"

import Link from "next/link"
import { Bell } from "lucide-react"
import { useState } from "react"

import { Empty } from "@/components/dashboard/page-ui"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useStored } from "@/hooks/use-stored"
import { statusColor, type BookingStatus } from "@/lib/booking"

export type Notice = {
  id: string
  title: string
  description: string
  href: string
  status: BookingStatus
}

function isNotice(value: unknown): value is Notice {
  if (typeof value !== "object" || value === null) return false
  const item = value as Record<string, unknown>
  return (
    ["id", "title", "description", "href"].every((key) => typeof item[key] === "string") &&
    typeof item.status === "string" &&
    item.status in statusColor
  )
}

function parseArchive(raw?: string | null): { ids: string[]; items: Notice[] } {
  try {
    const value = JSON.parse(raw ?? "{}")
    const items: Notice[] = Array.isArray(value.items) ? value.items.filter(isNotice) : []
    const ids: string[] = Array.isArray(value.ids)
      ? value.ids.filter((id: unknown) => typeof id === "string")
      : []
    return { ids, items }
  } catch {
    return { ids: [], items: [] }
  }
}

export function Notices({
  notices,
  total,
  storageKey,
}: {
  notices: Notice[]
  total: number
  storageKey: string
}) {
  const [view, setView] = useState<"active" | "archived">("active")
  const [stored, setStored] = useStored(storageKey)

  const archive = parseArchive(stored)
  const archivedIds = new Set(archive.ids)
  const active = notices.filter((notice) => !archivedIds.has(notice.id))
  const unread = Math.max(0, total - (notices.length - active.length))
  const visible = view === "active" ? active : archive.items

  const save = (items: Notice[], ids: string[]) => setStored(JSON.stringify({ ids, items }))
  const archiveNotices = (items: Notice[]) =>
    save([...items, ...archive.items], [...archive.ids, ...items.map((item) => item.id)])
  const restore = (id: string) =>
    save(
      archive.items.filter((item) => item.id !== id),
      archive.ids.filter((item) => item !== id)
    )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative"
          aria-label={unread ? `Notifications, ${unread} new` : "Notifications"}
        >
          <Bell />
          {unread > 0 ? (
            <span className="absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-primary px-1 text-[10px] leading-4 text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          ) : null}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[min(22rem,calc(100vw-1.5rem))] rounded-xl p-0"
      >
        <div className="flex items-center justify-between gap-3 border-b px-3 py-2.5">
          <ToggleGroup
            type="single"
            size="sm"
            value={view}
            onValueChange={(next) => next && setView(next as typeof view)}
            aria-label="Notifications shown"
          >
            <ToggleGroupItem value="active">New</ToggleGroupItem>
            <ToggleGroupItem value="archived">Archived</ToggleGroupItem>
          </ToggleGroup>
          {view === "active" && active.length > 0 ? (
            <Button variant="ghost" size="xs" onClick={() => archiveNotices(active)}>
              Archive all
            </Button>
          ) : null}
        </div>

        {visible.length === 0 ? (
          <Empty title={view === "active" ? "You're all caught up" : "Nothing archived"} />
        ) : (
          <ul className="max-h-96 overflow-y-auto p-1">
            {visible.map((notice) => (
              <li key={notice.id} className="flex items-center gap-1">
                <DropdownMenuItem asChild className="min-w-0 flex-1 items-start gap-3 rounded-lg p-2.5">
                  <Link href={notice.href}>
                    <span
                      aria-hidden
                      className="mt-1.5 size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: statusColor[notice.status] }}
                    />
                    <span className="min-w-0">
                      <span className="block text-sm">{notice.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {notice.description}
                      </span>
                    </span>
                  </Link>
                </DropdownMenuItem>
                <Button
                  variant="ghost"
                  size="xs"
                  className="text-muted-foreground"
                  onClick={() =>
                    view === "active" ? archiveNotices([notice]) : restore(notice.id)
                  }
                >
                  {view === "active" ? "Archive" : "Restore"}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
