import { NextRequest, NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, setSessionCookie } from "@/lib/auth";

export const runtime = "nodejs";

const schema = z.object({ email: z.string().trim().email().max(254), password: z.string().min(1).max(72) });

export async function POST(request: NextRequest) {
  if (!process.env.HERE_POSTGRES_PRISMA_URL || !process.env.AUTH_SECRET) {
    return NextResponse.json({ error: "Sign-in is temporarily unavailable while the platform is being configured." }, { status: 503 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  try {
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
    const valid = user?.passwordHash ? await compare(parsed.data.password, user.passwordHash) : false;
    if (!user || !valid) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    if (user.status === "SUSPENDED") return NextResponse.json({ error: "This account is suspended. Contact Club Nexus support." }, { status: 403 });
    const token = await createSession(user.id, user.status);
    await setSessionCookie(token);
    return NextResponse.json({
      message: user.status === "PENDING" ? "Signed in. Your account is awaiting verification." : "Signed in successfully.",
      status: user.status,
      role: user.role,
      next: user.status === "PENDING" ? "/account" : user.role === "FOUNDER" || user.role === "DEPUTY_ADMIN" || user.role === "COMMITTEE_ADMIN" ? "/admin" : "/account",
    });
  } catch {
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Please try again." }, { status: 503 });
  }
}
