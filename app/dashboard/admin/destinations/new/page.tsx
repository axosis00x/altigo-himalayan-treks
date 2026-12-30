import { saveDestination } from "@/app/dashboard/admin/actions"
import { destinationSections } from "@/app/dashboard/admin/destinations/fields"
import { ContentForm } from "@/components/dashboard/content-form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireRole } from "@/lib/auth"

export default async function NewDestinationPage() {
  await requireRole("ADMIN", "/dashboard/admin/destinations/new")

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title="Add destination" />
      <ContentForm
        action={saveDestination.bind(null, null)}
        sections={destinationSections()}
        cancelHref="/dashboard/admin/destinations"
      />
    </div>
  )
}
