"use client"

import { useState } from "react"

import { FormField } from "@/components/form-field"
import { Input } from "@/components/ui/input"
import { UserAvatar } from "@/components/user-avatar"

const PRESETS = [
  { label: "Altigo logo", value: "/logo.webp" },
  { label: "Mountain 1", value: "/gallery/image9.jpeg" },
  { label: "Mountain 2", value: "/gallery/image8.jpeg" },
  { label: "Mountain 3", value: "/gallery/image7.jpeg" },
  { label: "Mountain 4", value: "/gallery/image6.jpeg" },
  { label: "Everest", value: "/ebc/5.jpg" },
  { label: "Annapurna", value: "/abc/8.jpg" },
  { label: "Mustang", value: "/upper-mustang/lomanthang.jpg" },
]

export function AvatarPicker({ name, defaultValue }: { name: string; defaultValue: string | null }) {
  const [value, setValue] = useState(defaultValue ?? "")
  const isPreset = value === "" || PRESETS.some((preset) => preset.value === value)

  return (
    <div className="space-y-5">
      <input type="hidden" name="avatarUrl" value={value} readOnly />

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Picture</legend>
        <div className="flex flex-wrap gap-3">
          {[{ label: "Your initials", value: "" }, ...PRESETS].map((option) => (
            <label key={option.label} title={option.label} className="cursor-pointer">
              <input
                type="radio"
                name="avatarPreset"
                className="peer sr-only"
                checked={value === option.value}
                onChange={() => setValue(option.value)}
              />
              <span className="sr-only">{option.label}</span>
              <UserAvatar
                name={name}
                src={option.value}
                className="size-12 ring-offset-2 ring-offset-card peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:ring-2 peer-focus-visible:ring-foreground"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <FormField id="avatarLink" label="Or use an image link">
        <Input
          id="avatarLink"
          type="url"
          value={isPreset ? "" : value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      </FormField>
    </div>
  )
}
