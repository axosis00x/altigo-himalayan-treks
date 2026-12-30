import { notFound } from "next/navigation"

import { savePackage } from "@/app/dashboard/admin/actions"
import { packageSections } from "@/app/dashboard/admin/packages/fields"
import { ContentForm } from "@/components/dashboard/content-form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireRole } from "@/lib/auth"
import { getPackageById } from "@/lib/content"

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN", "/dashboard/admin/packages")

  const { id } = await params
  const item = await getPackageById(id)
  if (!item) notFound()

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={item.name} />
      <ContentForm
        action={savePackage.bind(null, id)}
        sections={packageSections(item)}
        cancelHref="/dashboard/admin/packages"
      />
    </div>
  )
}
