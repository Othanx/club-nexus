import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const bodySchema = z.object({
  secret: z.string().min(32),
  email: z.string().email(),
  displayName: z.string().min(2).max(80),
  password: z.string().min(10).max(72),
});

function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.BOOTSTRAP_SECRET;
  const founderEmail = process.env.FOUNDER_EMAIL?.toLowerCase();
  if (!configuredSecret || !founderEmail || !process.env.HERE_POSTGRES_PRISMA_URL) {
    return NextResponse.json({ error: "Founder bootstrap is not configured." }, { status: 503 });
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request. Use a valid founder email and a password of at least 10 characters." }, { status: 400 });
  const { secret, email, displayName, password } = parsed.data;
  if (Buffer.byteLength(password, "utf8") > 72) return NextResponse.json({ error: "Password is too long." }, { status: 400 });
  if (!safeEqual(secret, configuredSecret) || email.toLowerCase() !== founderEmail) {
    return NextResponse.json({ error: "Not authorised." }, { status: 403 });
  }
  try {
    const passwordHash = await hash(password, 12);
    const result = await prisma.$transaction(async (tx) => {
      const existingFounder = await tx.user.findFirst({ where: { role: "FOUNDER" } });
      if (existingFounder) return { created: false, reason: "Founder already initialised. Contact the existing Founder to recover access." };
      const existingUser = await tx.user.findUnique({ where: { email: founderEmail } });
      const founder = existingUser
        ? await tx.user.update({ where: { email: founderEmail }, data: { role: "FOUNDER", status: "ACTIVE", displayName, passwordHash } })
        : await tx.user.create({ data: { email: founderEmail, displayName, passwordHash, role: "FOUNDER", status: "ACTIVE" } });
      await tx.auditLog.create({ data: { actorId: founder.id, action: "FOUNDER_BOOTSTRAP", targetType: "User", targetId: founder.id } });
      return { created: true };
    });
    if (!result.created) return NextResponse.json({ error: result.reason }, { status: 409 });
    return NextResponse.json({ message: "Founder account initialised. Sign in using the configured founder email and password." });
  } catch {
    return NextResponse.json({ error: "Founder bootstrap failed." }, { status: 500 });
  }
}
