import { notFound } from "next/navigation"

import { saveDestination } from "@/app/dashboard/admin/actions"
import { destinationSections } from "@/app/dashboard/admin/destinations/fields"
import { ContentForm } from "@/components/dashboard/content-form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireRole } from "@/lib/auth"
import { getDestinationById } from "@/lib/content"

export default async function EditDestinationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN", "/dashboard/admin/destinations")

  const { id } = await params
  const item = await getDestinationById(id)
  if (!item) notFound()

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={item.name} />
      <ContentForm
        action={saveDestination.bind(null, id)}
        sections={destinationSections(item)}
        cancelHref="/dashboard/admin/destinations"
      />
    </div>
  )
}
