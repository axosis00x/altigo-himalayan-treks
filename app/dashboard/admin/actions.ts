"use server"

import { updateTag } from "next/cache"
import { redirect } from "next/navigation"

import type { ContentFormState } from "@/components/dashboard/content-form"
import { requireRole } from "@/lib/auth"
import { InputError, toSlug, upsertDestination, upsertPackage } from "@/lib/cms"
import {
  DESTINATIONS_TAG,
  getDestinationById,
  getPackageById,
  PACKAGES_TAG,
} from "@/lib/content"

function readValues(formData: FormData) {
  const values: Record<string, string> = {}
  formData.forEach((value, key) => {
    if (typeof value === "string" && !key.startsWith("$")) values[key] = value
  })
  return values
}

function failure(error: unknown, values: Record<string, string>): ContentFormState {
  if (error instanceof InputError) return { error: error.message, values }
  console.error("Unable to save content:", error)
  return { error: "Your changes weren't saved. Please try again.", values }
}

/** `id` is null when creating. */
export async function savePackage(
  id: string | null,
  _state: ContentFormState,
  formData: FormData
): Promise<ContentFormState> {
  await requireRole("ADMIN", "/dashboard/admin/packages")

  const values = readValues(formData)
  const text = (key: string) => values[key] ?? ""
  try {
    if (!id && (await getPackageById(toSlug(text("id"))))) {
      throw new InputError(`The ID "${toSlug(text("id"))}" is already used by another package.`)
    }

    await upsertPackage({
      id: id ?? text("id"),
      name: text("name"),
      image: text("image"),
      duration: text("duration"),
      altitude: text("altitude"),
      difficulty: text("difficulty"),
      idealFor: text("idealFor"),
      summary: text("summary"),
      pricingLines: text("pricingLines"),
      itineraryLines: text("itineraryLines"),
      includesLines: text("includesLines"),
      excludesLines: text("excludesLines"),
    })
  } catch (error) {
    return failure(error, values)
  }

  updateTag(PACKAGES_TAG)
  redirect("/dashboard/admin/packages")
}

/** `id` is null when creating. */
export async function saveDestination(
  id: string | null,
  _state: ContentFormState,
  formData: FormData
): Promise<ContentFormState> {
  await requireRole("ADMIN", "/dashboard/admin/destinations")

  const values = readValues(formData)
  const text = (key: string) => values[key] ?? ""
  // Number("") is 0, which would quietly drop the pin in the Atlantic.
  const number = (key: string) => (text(key).trim() ? Number(text(key)) : NaN)
  try {
    if (!id && (await getDestinationById(toSlug(text("id"))))) {
      throw new InputError(`The ID "${toSlug(text("id"))}" is already used by another destination.`)
    }

    await upsertDestination({
      id: id ?? text("id"),
      name: text("name"),
      image: text("image"),
      region: text("region"),
      duration: text("duration"),
      elevation: text("elevation"),
      lat: number("lat"),
      lng: number("lng"),
      desc: text("desc"),
      difficulty: text("difficulty"),
      bestSeason: text("bestSeason"),
      permits: text("permits"),
      mapCenterLat: number("mapCenterLat"),
      mapCenterLng: number("mapCenterLng"),
      mapZoom: number("mapZoom"),
      trailLines: text("trailLines"),
    })
  } catch (error) {
    return failure(error, values)
  }

  updateTag(DESTINATIONS_TAG)
  redirect("/dashboard/admin/destinations")
}
