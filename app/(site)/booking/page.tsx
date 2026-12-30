import { redirect } from "next/navigation";

import BookingForm from "@/components/booking-form";
import { PageIntro, PageShell } from "@/components/page-shell";
import { getCurrentUser } from "@/lib/auth";
import { getBookingOptions } from "@/lib/content";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; package?: string }>;
}) {
  const query = await searchParams;
  const [options, user] = await Promise.all([
    getBookingOptions(query.lang),
    // The form still works for browsing prices if the database is down.
    getCurrentUser().catch(() => null),
  ]);
  if (user?.role === "ADMIN") redirect("/dashboard/admin");

  return (
    <PageShell>
      <PageIntro
        eyebrow="Booking Request"
        title="Customize and book your trek"
        description="Tell us who's coming, where you want to go and when. We'll confirm your request and follow up by email."
      />
      <div className="mt-10">
        <BookingForm
          {...options}
          initialPackageId={query.package}
          user={user && { fullName: user.fullName, email: user.email }}
        />
      </div>
    </PageShell>
  );
}
