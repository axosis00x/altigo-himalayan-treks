import type { Metadata } from "next"
import { Suspense, type ReactNode } from "react"

import { SideNav } from "@/components/dashboard/side-nav"
import { Notices, type Notice } from "@/components/dashboard/notices"
import { TopBar } from "@/components/dashboard/top-bar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getCurrentUser, requireUser } from "@/lib/auth"
import type { SessionUser } from "@/lib/auth/session"
import { statusLabel } from "@/lib/booking"
import { prisma } from "@/lib/db"
import { formatDate } from "@/lib/format"

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
}

async function loadNotices(user: SessionUser): Promise<{ notices: Notice[]; total: number }> {
  if (user.role === "ADMIN") {
    const where = { status: "PENDING" as const }
    const [total, bookings] = await Promise.all([
      prisma.booking.count({ where }),
      prisma.booking.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          packageName: true,
          createdAt: true,
          user: { select: { fullName: true } },
        },
      }),
    ])

    return {
      total,
      notices: bookings.map((booking) => ({
        id: booking.id,
        title: `${booking.user.fullName} requested ${booking.packageName}`,
        description: formatDate(booking.createdAt),
        href: "/dashboard/admin/customers",
        status: "PENDING",
      })),
    }
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    take: 5,
    select: { id: true, packageName: true, status: true, updatedAt: true },
  })

  return {
    total: bookings.length,
    notices: bookings.map((booking) => ({
      // Including the status lets a decision show up after the request was archived.
      id: `${booking.id}:${booking.status}`,
      title: `${booking.packageName}: ${statusLabel[booking.status].toLowerCase()}`,
      description: `Updated ${formatDate(booking.updatedAt)}`,
      href: "/dashboard/customer",
      status: booking.status,
    })),
  }
}

async function UserNav() {
  return <SideNav user={await requireUser("/dashboard")} />
}

async function UserNotices() {
  const user = await getCurrentUser()
  if (!user) return null

  const { notices, total } = await loadNotices(user).catch((error) => {
    console.error("Unable to load notifications:", error)
    return { notices: [], total: 0 }
  })

  return (
    <Notices
      notices={notices}
      total={total}
      storageKey={`altigo-archived-notifications-${user.id}`}
    />
  )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Suspense
        fallback={
          <div className="hidden w-(--sidebar-width) shrink-0 border-r border-sidebar-border md:block" />
        }
      >
        <UserNav />
      </Suspense>

      <SidebarInset className="min-w-0">
        <TopBar>
          <Suspense fallback={null}>
            <UserNotices />
          </Suspense>
        </TopBar>
        <div className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
