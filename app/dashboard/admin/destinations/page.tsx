import { ContentTable } from "@/components/dashboard/content-table"
import { requireRole } from "@/lib/auth"
import { getAllDestinations } from "@/lib/content"

export default async function AdminDestinationsPage() {
  await requireRole("ADMIN", "/dashboard/admin/destinations")
  const items = await getAllDestinations()

  return (
    <ContentTable
      title="Destinations"
      noun="destination"
      basePath="/dashboard/admin/destinations"
      columns={["Region", "Duration", "Difficulty"]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        cells: [item.region, item.duration, item.difficulty],
      }))}
    />
  )
}
