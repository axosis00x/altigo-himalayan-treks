import { NextRequest, NextResponse } from "next/server";
import { getSessionTokenFromRequest, getUserBySessionToken } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

/** An uploaded profile picture, visible to its owner and to admins. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = getSessionTokenFromRequest(request);
  const user = token ? await getUserBySessionToken(token) : null;
  const canView = user && (user.id === id || user.role === "ADMIN");
  const avatar = canView ? await prisma.avatar.findUnique({ where: { userId: id } }) : null;

  if (!avatar) return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });

  return new NextResponse(avatar.data, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "private, max-age=31536000, immutable",
    },
  });
}
