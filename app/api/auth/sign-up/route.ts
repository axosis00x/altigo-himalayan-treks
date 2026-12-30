import { UserRole } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie, createUserSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { isRateLimited } from "@/lib/rate-limit";
import { getPrismaAuthFriendlyError } from "@/lib/db-errors";

function isStrongPassword(password: string) {
  return password.length >= 8 && password.length <= 200;
}

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(request, "sign-up", 20)) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again in 15 minutes." },
        { status: 429 },
      );
    }

    const body = await request.json();
    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");

    if (!fullName || fullName.length > 80) {
      return NextResponse.json({ error: "Enter a name of up to 80 characters." }, { status: 400 });
    }

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    if (!isStrongPassword(password)) {
      return NextResponse.json(
        { error: "Password must be 8 to 200 characters." },
        { status: 400 },
      );
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 },
      );
    }

    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        passwordHash: hashPassword(password),
        role: UserRole.CUSTOMER,
      },
      select: {
        id: true,
      },
    });

    const { token, expiresAt } = await createUserSession(user.id);
    const response = NextResponse.json({ success: true });
    attachSessionCookie(response, token, expiresAt);
    return response;
  } catch (error) {
    const friendlyError = getPrismaAuthFriendlyError(error);
    if (friendlyError) {
      return NextResponse.json(
        { error: friendlyError.message },
        { status: friendlyError.status },
      );
    }

    return NextResponse.json({ error: "Unable to create account." }, { status: 500 });
  }
}
