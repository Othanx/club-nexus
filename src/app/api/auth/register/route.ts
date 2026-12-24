import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, setSessionCookie } from "@/lib/auth";

export const runtime = "nodejs";

const common = {
  displayName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(10).max(72),
};

const schema = z.discriminatedUnion("accountType", [
  z.object({
    ...common,
    accountType: z.literal("individual"),
    schoolName: z.string().trim().min(2).max(120),
    requestedRole: z.enum(["CLUB_MEMBER", "CLUB_PRESIDENT", "CLUB_PATRON"]).default("CLUB_MEMBER"),
  }),
  z.object({
    ...common,
    accountType: z.literal("organisation"),
    organisationName: z.string().trim().min(2).max(160),
    organisationWebsite: z.string().trim().url().max(300).optional().or(z.literal("")),
    organisationDistrict: z.string().trim().max(100).optional(),
    organisationDescription: z.string().trim().max(1000).optional(),
  }),
]);

export async function POST(request: NextRequest) {
  if (!process.env.HERE_POSTGRES_PRISMA_URL || !process.env.AUTH_SECRET) {
    return NextResponse.json({ error: "Registration is temporarily unavailable while the platform is being configured." }, { status: 503 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your details. Enter your name, a valid email, a password of at least 10 characters, and the required school or organisation information." }, { status: 400 });
  }
  const data = parsed.data;
  if (Buffer.byteLength(data.password, "utf8") > 72) {
    return NextResponse.json({ error: "Password is too long. Use no more than 72 bytes." }, { status: 400 });
  }
  const email = data.email.toLowerCase();
  try {
    if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
      return NextResponse.json({ error: "An account with this email already exists. Try signing in." }, { status: 409 });
    }
    const passwordHash = await hash(data.password, 12);
    if (data.accountType === "organisation") {
      const user = await prisma.$transaction(async (tx) => {
        const organisation = await tx.organisation.create({
          data: {
            name: data.organisationName,
            contactEmail: email,
            website: data.organisationWebsite || null,
            district: data.organisationDistrict || null,
            description: data.organisationDescription || null,
            status: "PENDING",
          },
        });
        return tx.user.create({
          data: {
            email, displayName: data.displayName, passwordHash,
            role: "ORGANISATION_ADMIN", status: "PENDING",
            organisationId: organisation.id,
          },
          select: { id: true },
        });
      });
      return NextResponse.json({ message: "Your organisation application has been received. Your account is created and will be activated after verification.", accountId: user.id, status: "PENDING" }, { status: 201 });
    }
    const user = await prisma.user.create({
      data: {
        email, displayName: data.displayName, passwordHash,
        role: data.requestedRole === "CLUB_PRESIDENT" ? "CLUB_MEMBER" : "CLUB_MEMBER",
        requestedRole: data.requestedRole,
        schoolName: data.schoolName,
        status: data.requestedRole === "CLUB_PRESIDENT" ? "PENDING" : "ACTIVE",
      },
      select: { id: true },
    });
    const session = await createSession(user.id, data.requestedRole === "CLUB_PRESIDENT" ? "PENDING" : "ACTIVE", "CLUB_MEMBER");
    await setSessionCookie(session);
    return NextResponse.json({
      next: "/",
      message: data.requestedRole === "CLUB_PRESIDENT"
        ? "Your account has been created. Your Club President application is awaiting administration verification."
        : "Your Club Nexus member account is active. You can sign in now.",
      accountId: user.id,
      status: data.requestedRole === "CLUB_PRESIDENT" ? "PENDING" : "ACTIVE",
    }, { status: 201 });
  } catch (error) {
    console.error("Club Nexus registration operation failed.", error instanceof Error ? error.name : "UnknownError");
    return NextResponse.json({ error: "We could not complete registration. Please try again. If the problem continues, contact Club Nexus support." }, { status: 500 });
  }
}
