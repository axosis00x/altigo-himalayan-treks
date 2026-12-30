import { NextRequest, NextResponse } from "next/server";
import {
  getSessionTokenFromRequest,
  getUserBySessionToken,
} from "@/lib/auth/session";
import { isClosedTrek } from "@/lib/content";
import { prisma } from "@/lib/db";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const sessionToken = getSessionTokenFromRequest(request);

  if (!sessionToken) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }

  const user = await getUserBySessionToken(sessionToken);

  if (!user) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }

  if (isRateLimited(request, "booking", 20)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in 15 minutes." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const destination = String(body?.destination ?? "").trim();
    const packageName = String(body?.packageName ?? "").trim();
    const notes = String(body?.notes ?? "").trim();
    const people = Number(body?.people ?? 0);
    const startDateRaw = String(body?.startDate ?? "");
    const startDate = new Date(startDateRaw);

    if (!destination || !packageName || !startDateRaw || Number.isNaN(startDate.getTime())) {
      return NextResponse.json(
        { error: "Destination, package, and start date are required." },
        { status: 400 },
      );
    }

    if (startDate.getTime() < Date.now() - 24 * 60 * 60 * 1000) {
      return NextResponse.json({ error: "Choose a start date in the future." }, { status: 400 });
    }

    if (destination.length > 200 || packageName.length > 200 || notes.length > 5000) {
      return NextResponse.json({ error: "Your notes are too long." }, { status: 400 });
    }

    if (!Number.isInteger(people) || people < 1 || people > 50) {
      return NextResponse.json({ error: "People must be between 1 and 50." }, { status: 400 });
    }

    if (await isClosedTrek(destination, packageName)) {
      return NextResponse.json({ error: "This trek is unavailable right now." }, { status: 409 });
    }

    const booking = await prisma.booking.create({
      data: {
        destination,
        packageName,
        startDate,
        people,
        notes: notes || null,
        userId: user.id,
      },
      select: {
        id: true,
      },
    });

    return NextResponse.json({ success: true, bookingId: booking.id });
  } catch {
    return NextResponse.json({ error: "Unable to create booking." }, { status: 500 });
  }
}
