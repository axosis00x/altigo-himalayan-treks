"use server"

import { revalidatePath } from "next/cache"

import { requireUser } from "@/lib/auth"
import { avatarPath, isAvatarUpload, readAvatarUpload } from "@/lib/avatar"
import { prisma } from "@/lib/db"
import { ProfileValidationError, validateProfileInput } from "@/lib/validators/profile"

export type ProfileState = { error?: string; values?: Record<string, string> } | null

export async function saveProfile(_state: ProfileState, formData: FormData): Promise<ProfileState> {
  const user = await requireUser("/dashboard/profile")

  const text = (key: string) => String(formData.get(key) ?? "")
  const values = {
    fullName: text("fullName"),
    phoneNumber: text("phoneNumber"),
    country: text("country"),
    bio: text("bio"),
  }

  const picture = text("avatarUrl")

  try {
    if (isAvatarUpload(picture)) {
      const data = readAvatarUpload(picture)
      if (!data) throw new ProfileValidationError("That picture can't be used. Try another one.")

      const profile = validateProfileInput({ ...values, avatarUrl: "" })
      const avatarUrl = avatarPath(user.id, Date.now().toString(36))
      await prisma.user.update({
        where: { id: user.id },
        data: {
          ...profile,
          avatarUrl,
          avatar: { upsert: { create: { data }, update: { data } } },
        },
      })
    } else {
      const profile = validateProfileInput({ ...values, avatarUrl: picture })
      await prisma.user.update({ where: { id: user.id }, data: profile })
      // The uploaded photo is no longer in use.
      if (!profile.avatarUrl?.startsWith(avatarPath(user.id))) {
        await prisma.avatar.deleteMany({ where: { userId: user.id } })
      }
    }
  } catch (error) {
    if (error instanceof ProfileValidationError) return { error: error.message, values }
    console.error("Unable to update profile:", error)
    return { error: "Your profile wasn't saved. Please try again.", values }
  }

  // The name and picture also appear in the sidebar.
  revalidatePath("/dashboard", "layout")
  return { values }
}
