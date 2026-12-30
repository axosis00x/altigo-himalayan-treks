"use client"

import Image from "next/image"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getInitials } from "@/lib/format"

const LOCAL_IMAGE = /^\/[\w-][\w\-./]*$/

export function UserAvatar({
  name,
  src,
  className,
}: {
  name: string
  src?: string | null
  className?: string
}) {
  return (
    <Avatar className={className}>
      {src && LOCAL_IMAGE.test(src) ? (
        // Preset pictures are full-size photos, so let Next.js resize them.
        <Image src={src} alt="" width={96} height={96} className="size-full object-cover" />
      ) : (
        <>
          {src ? (
            <AvatarImage src={src} alt="" referrerPolicy="no-referrer" className="object-cover" />
          ) : null}
          <AvatarFallback className="bg-primary/25 text-xs font-medium text-foreground">
            {getInitials(name)}
          </AvatarFallback>
        </>
      )}
    </Avatar>
  )
}
