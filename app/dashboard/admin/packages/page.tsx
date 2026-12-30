import { ContentTable } from "@/components/dashboard/content-table"
import { requireRole } from "@/lib/auth"
import { getAllPackages } from "@/lib/content"

export default async function AdminPackagesPage() {
  await requireRole("ADMIN", "/dashboard/admin/packages")
  const items = await getAllPackages()

  return (
    <ContentTable
      title="Packages"
      noun="package"
      basePath="/dashboard/admin/packages"
      columns={["Duration", "Difficulty", "Ideal for"]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        cells: [item.duration, item.difficulty, item.idealFor],
      }))}
    />
  )
}
