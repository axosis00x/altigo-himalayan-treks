"use client"

import Image from "next/image"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const LOCAL_IMAGE = /^\/[\w-][\w\-./]*$/

/** Shows the picture, or the first letter of the email when there is none. */
export function UserAvatar({
  email,
  src,
  className,
}: {
  email: string
  src?: string | null
  className?: string
}) {
  return (
    // Without the key, the letter stays hidden after a loaded picture is removed.
    <Avatar key={src} className={cn("@container", className)}>
      {src && LOCAL_IMAGE.test(src) ? (
        // Preset pictures are full-size photos, so let Next.js resize them.
        <Image src={src} alt="" width={96} height={96} className="size-full object-cover" />
      ) : (
        <>
          {src ? (
            <AvatarImage src={src} alt="" referrerPolicy="no-referrer" className="object-cover" />
          ) : null}
          <AvatarFallback className="bg-primary/25 text-[42cqi] font-medium text-foreground">
            {email.charAt(0).toUpperCase()}
          </AvatarFallback>
        </>
      )}
    </Avatar>
  )
}
