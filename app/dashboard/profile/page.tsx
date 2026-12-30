import { redirect } from "next/navigation"

import { ProfileForm } from "@/app/dashboard/profile/form"
import { PageHead } from "@/components/dashboard/page-ui"
import { requireUser } from "@/lib/auth"
import { prisma } from "@/lib/db"

export default async function ProfilePage() {
  const user = await requireUser("/dashboard/profile")
  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      fullName: true,
      email: true,
      avatarUrl: true,
      googleAvatarUrl: true,
      phoneNumber: true,
      country: true,
      bio: true,
    },
  })
  if (!profile) redirect("/sign-in?next=/dashboard/profile")

  return (
    <div className="max-w-3xl space-y-6">
      <PageHead title="Profile" />
      <ProfileForm profile={profile} />
    </div>
  )
}
