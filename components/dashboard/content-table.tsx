import Link from "next/link"

import { Empty, PageHead, Panel } from "@/components/dashboard/page-ui"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/** The list page for packages and destinations. */
export function ContentTable({
  title,
  noun,
  basePath,
  columns,
  rows,
}: {
  title: string
  noun: string
  basePath: string
  columns: string[]
  rows: { id: string; name: string; cells: string[] }[]
}) {
  return (
    <div className="space-y-6">
      <PageHead title={title} description={`${rows.length} on the site`}>
        <Button asChild>
          <Link href={`${basePath}/new`}>Add {noun}</Link>
        </Button>
      </PageHead>

      <Panel flush>
        {rows.length ? (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent [&>th]:font-normal [&>th]:text-muted-foreground">
                <TableHead className="pl-4 sm:pl-5">Name</TableHead>
                {columns.map((column) => (
                  <TableHead key={column} className="hidden md:table-cell">
                    {column}
                  </TableHead>
                ))}
                <TableHead className="pr-4 sm:pr-5">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} className="[&>td]:py-3">
                  <TableCell className="max-w-52 pl-4 sm:max-w-72 sm:pl-5">
                    <p className="truncate font-medium">{row.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{row.id}</p>
                  </TableCell>
                  {row.cells.map((cell, index) => (
                    <TableCell
                      key={columns[index]}
                      className="hidden max-w-56 truncate text-muted-foreground md:table-cell"
                    >
                      {cell}
                    </TableCell>
                  ))}
                  <TableCell className="pr-4 text-right sm:pr-5">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`${basePath}/${row.id}`} aria-label={`Edit ${row.name}`}>
                        Edit
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <Empty title={`No ${title.toLowerCase()} yet`} />
        )}
      </Panel>
    </div>
  )
}
