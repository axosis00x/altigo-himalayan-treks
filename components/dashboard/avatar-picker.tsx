"use client"

import { Upload } from "lucide-react"
import { useRef, useState, type ChangeEvent } from "react"

import { FormField } from "@/components/form-field"
import { Button } from "@/components/ui/button"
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

const SIZE = 320

/** Crops the middle square and shrinks it, so any photo becomes a small JPEG. */
async function toAvatar(file: File) {
  const image = await createImageBitmap(file)
  const side = Math.min(image.width, image.height)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = SIZE

  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas is unavailable")
  context.imageSmoothingQuality = "high"
  // JPEG has no transparency, which would otherwise turn black.
  context.fillStyle = "#fff"
  context.fillRect(0, 0, SIZE, SIZE)
  context.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    0,
    0,
    SIZE,
    SIZE
  )
  image.close()
  return canvas.toDataURL("image/jpeg", 0.85)
}

export function AvatarPicker({
  email,
  googleAvatarUrl,
  defaultValue,
}: {
  email: string
  googleAvatarUrl: string | null
  defaultValue: string | null
}) {
  const [value, setValue] = useState(defaultValue ?? "")
  const [upload, setUpload] = useState(defaultValue?.startsWith("/api/avatar/") ? defaultValue : "")
  const [error, setError] = useState("")
  const fileInput = useRef<HTMLInputElement>(null)

  // An empty value means the default picture.
  const options = [
    { label: googleAvatarUrl ? "Google picture" : "Letter of your email", value: "" },
    ...(upload ? [{ label: "Your photo", value: upload }] : []),
    ...PRESETS,
  ]
  const isLink = !options.some((option) => option.value === value)

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return

    try {
      const picture = await toAvatar(file)
      setUpload(picture)
      setValue(picture)
      setError("")
    } catch {
      setError("That file couldn't be opened as a picture. Try a JPG, PNG or WebP.")
    }
    // Lets the same file be chosen again.
    input.value = ""
  }

  return (
    <div className="space-y-5">
      <input type="hidden" name="avatarUrl" value={value} readOnly />

      <div className="flex items-center gap-4">
        <UserAvatar email={email} src={value || googleAvatarUrl} className="size-20" />
        <div className="space-y-2">
          <Button type="button" variant="outline" onClick={() => fileInput.current?.click()}>
            <Upload />
            Upload photo
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            aria-label="Upload photo"
            className="hidden"
            onChange={onFile}
          />
          {error ? (
            <p role="alert" className="text-xs text-red-200">
              {error}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              {upload.startsWith("data:") && value === upload
                ? "Save to use this photo."
                : "Pick a picture from your device."}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Or choose one of these</legend>
        <div className="flex flex-wrap gap-3">
          {options.map((option) => (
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
                email={email}
                src={option.value || googleAvatarUrl}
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
          value={isLink ? value : ""}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      </FormField>
    </div>
  )
}
