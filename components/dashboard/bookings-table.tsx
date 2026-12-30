import type { ReactNode } from "react"

import { StatusBadge } from "@/components/dashboard/page-ui"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { BookingStatus } from "@/lib/booking"
import { formatDate, formatUsd } from "@/lib/format"

export type BookingRow = {
  id: string
  customer?: { name: string; email: string }
  packageName: string
  destination: string
  status: BookingStatus
  startDate: string
  createdAt: string
  people: number
  amount: number | null
}

export function BookingsTable({
  rows,
  renderActions,
}: {
  rows: BookingRow[]
  renderActions?: (row: BookingRow) => ReactNode
}) {
  const showCustomer = rows.some((row) => row.customer)
  // On phones the action buttons need the room, so the status moves under the name.
  const statusClass = renderActions ? "hidden sm:table-cell" : undefined

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent [&>th]:font-normal [&>th]:text-muted-foreground">
          <TableHead className="pl-4 sm:pl-5">{showCustomer ? "Customer" : "Trek"}</TableHead>
          {showCustomer ? <TableHead className="hidden md:table-cell">Trek</TableHead> : null}
          <TableHead className={statusClass}>Status</TableHead>
          <TableHead className="hidden lg:table-cell">Requested</TableHead>
          <TableHead className="hidden sm:table-cell">Departs</TableHead>
          <TableHead className="hidden text-right lg:table-cell">People</TableHead>
          <TableHead className="hidden pr-4 text-right sm:table-cell sm:pr-5">Quote</TableHead>
          {renderActions ? (
            <TableHead className="pr-4 sm:pr-5">
              <span className="sr-only">Actions</span>
            </TableHead>
          ) : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id} className="[&>td]:py-3">
            <TableCell className="max-w-44 pl-4 sm:max-w-60 sm:pl-5">
              {row.customer ? (
                <>
                  <p className="truncate font-medium">{row.customer.name}</p>
                  <p className="hidden truncate text-xs text-muted-foreground md:block">
                    {row.customer.email}
                  </p>
                  <p className="truncate text-xs text-muted-foreground md:hidden">
                    {row.packageName}
                  </p>
                </>
              ) : (
                <Trek row={row} />
              )}
              {renderActions ? (
                <div className="mt-1 text-xs sm:hidden">
                  <StatusBadge status={row.status} />
                </div>
              ) : null}
            </TableCell>
            {showCustomer ? (
              <TableCell className="hidden max-w-56 md:table-cell">
                <Trek row={row} />
              </TableCell>
            ) : null}
            <TableCell className={statusClass}>
              <StatusBadge status={row.status} />
            </TableCell>
            <TableCell className="hidden text-muted-foreground lg:table-cell">
              {formatDate(row.createdAt)}
            </TableCell>
            <TableCell className="hidden text-muted-foreground sm:table-cell">
              {formatDate(row.startDate)}
            </TableCell>
            <TableCell className="hidden text-right tabular-nums lg:table-cell">
              {row.people}
            </TableCell>
            <TableCell className="hidden pr-4 text-right tabular-nums sm:table-cell sm:pr-5">
              {row.amount === null ? "–" : formatUsd(row.amount)}
            </TableCell>
            {renderActions ? (
              <TableCell className="pr-4 text-right sm:pr-5">{renderActions(row)}</TableCell>
            ) : null}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function Trek({ row }: { row: BookingRow }) {
  return (
    <>
      <p className="truncate">{row.packageName}</p>
      {row.destination !== row.packageName ? (
        <p className="truncate text-xs text-muted-foreground">{row.destination}</p>
      ) : null}
    </>
  )
}
