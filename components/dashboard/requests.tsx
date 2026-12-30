"use client"

import { Search } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { BookingsTable, type BookingRow } from "@/components/dashboard/bookings-table"
import { Empty, PageHead, Panel } from "@/components/dashboard/page-ui"
import { StatusFilter, type StatusFilterValue } from "@/components/dashboard/status-filter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { statusLabel, type BookingStatus } from "@/lib/booking"
import { formatDate, formatUsd } from "@/lib/format"

export type CustomerRow = {
  id: string
  name: string
  email: string
  country: string | null
  phone: string | null
  joined: string
}

export function Requests({
  initialBookings,
  customers,
}: {
  initialBookings: BookingRow[]
  customers: CustomerRow[]
}) {
  const [bookings, setBookings] = useState(initialBookings)
  const [view, setView] = useState<"requests" | "customers">("requests")
  const [status, setStatus] = useState<StatusFilterValue>(
    initialBookings.some((booking) => booking.status === "PENDING") ? "PENDING" : "ALL"
  )
  const [query, setQuery] = useState("")
  const [savingId, setSavingId] = useState<string | null>(null)

  const needle = query.trim().toLowerCase()
  const matches = (...values: (string | null | undefined)[]) =>
    values.some((value) => value?.toLowerCase().includes(needle))

  const found = bookings.filter((booking) =>
    matches(booking.customer?.name, booking.customer?.email, booking.packageName, booking.destination)
  )
  const shown = status === "ALL" ? found : found.filter((booking) => booking.status === status)
  const shownCustomers = customers.filter((customer) =>
    matches(customer.name, customer.email, customer.country, customer.phone)
  )

  const decide = async (booking: BookingRow, next: BookingStatus) => {
    setSavingId(booking.id)
    try {
      const response = await fetch(`/api/admin/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      })
      if (!response.ok) throw new Error()

      setBookings((rows) =>
        rows.map((row) => (row.id === booking.id ? { ...row, status: next } : row))
      )
      toast.success(
        `${statusLabel[next]} ${booking.customer?.name ?? "customer"}'s ${booking.packageName} request`
      )
    } catch {
      toast.error("The booking wasn't updated. Please try again.")
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <PageHead title="Bookings">
        <ToggleGroup
          type="single"
          variant="outline"
          value={view}
          onValueChange={(next) => next && setView(next as typeof view)}
          aria-label="View"
        >
          <ToggleGroupItem value="requests">Requests</ToggleGroupItem>
          <ToggleGroupItem value="customers">Customers</ToggleGroupItem>
        </ToggleGroup>
      </PageHead>

      <Panel flush>
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-3 sm:px-5">
          {view === "requests" ? (
            <StatusFilter bookings={found} value={status} onChange={setStatus} />
          ) : (
            <p className="text-sm text-muted-foreground">
              {shownCustomers.length} {shownCustomers.length === 1 ? "customer" : "customers"}
            </p>
          )}
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={view === "requests" ? "Name, email or trek" : "Name, email or country"}
              aria-label="Search"
              className="h-9 pl-9"
            />
          </div>
        </div>

        {view === "requests" ? (
          shown.length ? (
            <BookingsTable
              rows={shown}
              renderActions={(row) => (
                <div className="flex justify-end gap-2">
                  {row.status !== "REJECTED" ? (
                    <Button
                      size="sm"
                      variant={row.status === "PENDING" ? "outline" : "ghost"}
                      disabled={savingId === row.id}
                      onClick={() => decide(row, "REJECTED")}
                    >
                      Reject
                    </Button>
                  ) : null}
                  {row.status !== "APPROVED" ? (
                    <Button
                      size="sm"
                      variant={row.status === "PENDING" ? "default" : "ghost"}
                      disabled={savingId === row.id}
                      onClick={() => decide(row, "APPROVED")}
                    >
                      Approve
                    </Button>
                  ) : null}
                </div>
              )}
            />
          ) : (
            <Empty title="No matching requests">Try another status or search.</Empty>
          )
        ) : shownCustomers.length ? (
          <CustomersTable customers={shownCustomers} bookings={bookings} />
        ) : (
          <Empty title="No matching customers" />
        )}
      </Panel>
    </div>
  )
}

function CustomersTable({
  customers,
  bookings,
}: {
  customers: CustomerRow[]
  bookings: BookingRow[]
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent [&>th]:font-normal [&>th]:text-muted-foreground">
          <TableHead className="pl-4 sm:pl-5">Customer</TableHead>
          <TableHead className="hidden md:table-cell">Country</TableHead>
          <TableHead className="hidden md:table-cell">Phone</TableHead>
          <TableHead className="hidden lg:table-cell">Joined</TableHead>
          <TableHead className="text-right">Bookings</TableHead>
          <TableHead className="pr-4 text-right sm:pr-5">Approved value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => {
          const own = bookings.filter((booking) => booking.customer?.email === customer.email)
          const approvedValue = own.reduce(
            (total, booking) =>
              booking.status === "APPROVED" ? total + (booking.amount ?? 0) : total,
            0
          )
          return (
            <TableRow key={customer.id} className="[&>td]:py-3">
              <TableCell className="max-w-44 pl-4 sm:max-w-60 sm:pl-5">
                <p className="truncate font-medium">{customer.name}</p>
                <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
              </TableCell>
              <TableCell className="hidden text-muted-foreground md:table-cell">
                {customer.country ?? "–"}
              </TableCell>
              <TableCell className="hidden text-muted-foreground md:table-cell">
                {customer.phone ?? "–"}
              </TableCell>
              <TableCell className="hidden text-muted-foreground lg:table-cell">
                {formatDate(customer.joined)}
              </TableCell>
              <TableCell className="text-right tabular-nums">{own.length}</TableCell>
              <TableCell className="pr-4 text-right tabular-nums sm:pr-5">
                {formatUsd(approvedValue)}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
