"use server"

import { revalidatePath } from "next/cache"

import { requireUser } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { ProfileValidationError, validateProfileInput } from "@/lib/validators/profile"

export type ProfileState = { error?: string; values?: Record<string, string> } | null

export async function saveProfile(_state: ProfileState, formData: FormData): Promise<ProfileState> {
  const user = await requireUser("/dashboard/profile")

  const text = (key: string) => String(formData.get(key) ?? "")
  const values = {
    fullName: text("fullName"),
    avatarUrl: text("avatarUrl"),
    phoneNumber: text("phoneNumber"),
    country: text("country"),
    bio: text("bio"),
  }

  try {
    await prisma.user.update({ where: { id: user.id }, data: validateProfileInput(values) })
  } catch (error) {
    if (error instanceof ProfileValidationError) return { error: error.message, values }
    console.error("Unable to update profile:", error)
    return { error: "Your profile wasn't saved. Please try again.", values }
  }

  // The name and picture also appear in the sidebar.
  revalidatePath("/dashboard", "layout")
  return { values }
}
