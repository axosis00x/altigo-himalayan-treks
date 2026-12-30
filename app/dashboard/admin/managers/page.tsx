import { PageHead, Panel, Stats } from "@/components/dashboard/page-ui"
import { Badge } from "@/components/ui/badge"
import { UserAvatar } from "@/components/user-avatar"
import { requireRole } from "@/lib/auth"
import { pickAvatar } from "@/lib/avatar"
import { prisma } from "@/lib/db"
import { formatDate } from "@/lib/format"

type Person = {
  id: string
  fullName: string
  email: string
  avatarUrl: string | null
  googleAvatarUrl: string | null
  createdAt: Date
}

const personFields = {
  id: true,
  fullName: true,
  email: true,
  avatarUrl: true,
  googleAvatarUrl: true,
  createdAt: true,
}

export default async function ManagersPage() {
  const user = await requireRole("ADMIN", "/dashboard/admin/managers")

  const [managers, customerCount, recentCustomers] = await Promise.all([
    prisma.user.findMany({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
      select: personFields,
    }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.user.findMany({
      where: { role: "CUSTOMER" },
      orderBy: { createdAt: "desc" },
      take: 6,
      select: personFields,
    }),
  ])

  return (
    <div className="space-y-6">
      <PageHead title="Managers" description="People who can approve bookings and edit treks." />

      <Stats
        items={[
          { label: "Managers", value: managers.length },
          { label: "Customers", value: customerCount },
          { label: "All accounts", value: managers.length + customerCount },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <Panel flush title="Managers">
          <PeopleList people={managers} currentUserId={user.id} />
        </Panel>
        <Panel flush title="Newest customers">
          <PeopleList people={recentCustomers} />
        </Panel>
      </div>
    </div>
  )
}

function PeopleList({ people, currentUserId }: { people: Person[]; currentUserId?: string }) {
  if (!people.length) {
    return <p className="px-5 pb-5 text-sm text-muted-foreground">Nobody here yet.</p>
  }

  return (
    <ul className="divide-y border-t">
      {people.map((person) => (
        <li key={person.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
          <UserAvatar email={person.email} src={pickAvatar(person)} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-medium">
              <span className="truncate">{person.fullName}</span>
              {person.id === currentUserId ? <Badge variant="outline">You</Badge> : null}
            </p>
            <p className="truncate text-xs text-muted-foreground">{person.email}</p>
          </div>
          <p className="shrink-0 text-xs text-muted-foreground">
            Joined {formatDate(person.createdAt)}
          </p>
        </li>
      ))}
    </ul>
  )
}
