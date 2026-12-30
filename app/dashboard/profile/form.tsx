"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"

import { saveProfile } from "@/app/dashboard/profile/actions"
import { AvatarPicker } from "@/components/dashboard/avatar-picker"
import { Panel } from "@/components/dashboard/page-ui"
import { FormError, FormField } from "@/components/form-field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Profile = {
  fullName: string
  email: string
  avatarUrl: string | null
  googleAvatarUrl: string | null
  phoneNumber: string | null
  country: string | null
  bio: string | null
}

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, pending] = useActionState(saveProfile, null)
  const value = (key: "fullName" | "phoneNumber" | "country" | "bio") =>
    state?.values?.[key] ?? profile[key] ?? ""

  useEffect(() => {
    if (state && !state.error) toast.success("Profile saved")
  }, [state])

  return (
    <form action={formAction}>
      <Panel>
        <div className="space-y-6">
          <AvatarPicker
            // Start again from the saved picture.
            key={profile.avatarUrl}
            email={profile.email}
            googleAvatarUrl={profile.googleAvatarUrl}
            defaultValue={profile.avatarUrl}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="fullName" label="Full name">
              <Input
                id="fullName"
                name="fullName"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                defaultValue={value("fullName")}
              />
            </FormField>
            <FormField id="email" label="Email" hint="Your email can't be changed here.">
              <Input id="email" value={profile.email} readOnly className="text-muted-foreground" />
            </FormField>
            <FormField id="phoneNumber" label="Phone">
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                autoComplete="tel"
                placeholder="+977 98xxxxxxxx"
                defaultValue={value("phoneNumber")}
              />
            </FormField>
            <FormField id="country" label="Country">
              <Input
                id="country"
                name="country"
                autoComplete="country-name"
                defaultValue={value("country")}
              />
            </FormField>
            <FormField id="bio" label="About you" className="sm:col-span-2">
              <Textarea id="bio" name="bio" rows={4} maxLength={500} defaultValue={value("bio")} />
            </FormField>
          </div>

          <FormError>{state?.error}</FormError>

          <div className="flex justify-end">
            <Button type="submit" disabled={pending}>
              {pending ? "Saving…" : "Save"}
            </Button>
          </div>
        </div>
      </Panel>
    </form>
  )
}
