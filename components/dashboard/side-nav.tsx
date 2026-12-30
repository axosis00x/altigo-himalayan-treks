"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  CalendarPlus,
  ChartNoAxesColumn,
  ChevronsUpDown,
  Inbox,
  LogOut,
  MapPinned,
  MessageCircle,
  Mountain,
  Tickets,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { dashboardHomeForRole } from "@/lib/auth/redirect"
import type { SessionUser } from "@/lib/auth/session"

type NavItem = { title: string; href: string; icon: LucideIcon; exact?: boolean }

const NAV: Record<SessionUser["role"], NavItem[]> = {
  ADMIN: [
    { title: "Overview", href: "/dashboard/admin", icon: ChartNoAxesColumn, exact: true },
    { title: "Bookings", href: "/dashboard/admin/customers", icon: Inbox },
    { title: "Packages", href: "/dashboard/admin/packages", icon: Mountain },
    { title: "Destinations", href: "/dashboard/admin/destinations", icon: MapPinned },
    { title: "Managers", href: "/dashboard/admin/managers", icon: UsersRound },
  ],
  CUSTOMER: [
    { title: "My bookings", href: "/dashboard/customer", icon: Tickets, exact: true },
    { title: "New booking", href: "/dashboard/customer/new-booking", icon: CalendarPlus },
    { title: "Packages", href: "/dashboard/customer/packages", icon: Mountain },
    { title: "Destinations", href: "/dashboard/customer/destinations", icon: MapPinned },
    { title: "Contact us", href: "/contact", icon: MessageCircle },
  ],
}

export function SideNav({ user }: { user: SessionUser }) {
  const pathname = usePathname()
  const router = useRouter()
  const { setOpenMobile } = useSidebar()

  const isActive = (item: NavItem) =>
    pathname === item.href || (!item.exact && pathname.startsWith(`${item.href}/`))

  const signOut = async () => {
    // Leave the dashboard even if the request fails.
    await fetch("/api/auth/sign-out", { method: "POST" }).catch(() => {})
    router.push("/")
    router.refresh()
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b border-sidebar-border">
        <Link
          href={dashboardHomeForRole(user.role)}
          className="flex items-center gap-2.5 px-1 text-sm font-semibold text-foreground group-data-[collapsible=icon]:px-0"
        >
          <Image src="/logo.webp" alt="" width={32} height={32} className="size-8 object-contain" />
          <span className="truncate group-data-[collapsible=icon]:hidden">Altigo Treks</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV[user.role].map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item)}
                    tooltip={item.title}
                    className="h-9"
                  >
                    <Link href={item.href} onClick={() => setOpenMobile(false)}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" aria-label="Account menu">
              <UserAvatar name={user.fullName} src={user.avatarUrl} />
              <span className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-medium text-foreground">{user.fullName}</span>
                <span className="truncate text-xs text-muted-foreground">{user.email}</span>
              </span>
              <ChevronsUpDown className="text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile" onClick={() => setOpenMobile(false)}>
                <UserRound />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={signOut}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
