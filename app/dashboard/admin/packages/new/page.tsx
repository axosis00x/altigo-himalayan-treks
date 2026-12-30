import { savePackage } from "@/app/dashboard/admin/actions"
import { packageSections } from "@/app/dashboard/admin/packages/fields"
import { ContentForm } from "@/components/dashboard/content-form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireRole } from "@/lib/auth"

export default async function NewPackagePage() {
  await requireRole("ADMIN", "/dashboard/admin/packages/new")

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title="Add package" />
      <ContentForm
        action={savePackage.bind(null, null)}
        sections={packageSections()}
        cancelHref="/dashboard/admin/packages"
      />
    </div>
  )
}
