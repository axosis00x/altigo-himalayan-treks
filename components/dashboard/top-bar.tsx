import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function TopBar({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background px-4 sm:px-6">
      <SidebarTrigger className="-ml-2" />
      <div className="flex items-center gap-1">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
          <Link href="/">
            View site
            <ArrowUpRight />
          </Link>
        </Button>
        {children}
      </div>
    </header>
  )
}
