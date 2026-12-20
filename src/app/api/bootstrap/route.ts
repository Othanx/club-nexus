import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const bodySchema = z.object({
  secret: z.string().min(32),
  email: z.string().email(),
  displayName: z.string().min(2).max(80),
});

function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.BOOTSTRAP_SECRET;
  const founderEmail = process.env.FOUNDER_EMAIL?.toLowerCase();

  if (!configuredSecret || !founderEmail) {
    return NextResponse.json({ error: "Bootstrap is not configured." }, { status: 503 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const { secret, email, displayName } = parsed.data;
  if (!safeEqual(secret, configuredSecret) || email.toLowerCase() !== founderEmail) {
    return NextResponse.json({ error: "Not authorised." }, { status: 403 });
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const existingFounder = await tx.user.findFirst({ where: { role: "FOUNDER" } });
      if (existingFounder) return { created: false, reason: "Founder already initialised." };

      const existingUser = await tx.user.findUnique({ where: { email: founderEmail } });
      if (existingUser) {
        const updated = await tx.user.update({
          where: { email: founderEmail },
          data: { role: "FOUNDER", status: "ACTIVE", displayName },
        });
        await tx.auditLog.create({
          data: { actorId: updated.id, action: "FOUNDER_BOOTSTRAP", targetType: "User", targetId: updated.id },
        });
        return { created: true, userId: updated.id };
      }

      const founder = await tx.user.create({
        data: { email: founderEmail, displayName, role: "FOUNDER", status: "ACTIVE" },
      });
      await tx.auditLog.create({
        data: { actorId: founder.id, action: "FOUNDER_BOOTSTRAP", targetType: "User", targetId: founder.id },
      });
      return { created: true, userId: founder.id };
    });

    if (!result.created) return NextResponse.json({ error: result.reason }, { status: 409 });
    return NextResponse.json({ message: "Founder account initialised. Complete authentication setup before opening registration.", userId: result.userId });
  } catch {
    return NextResponse.json({ error: "Bootstrap failed." }, { status: 500 });
  }
}
