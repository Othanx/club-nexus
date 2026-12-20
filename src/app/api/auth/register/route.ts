import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const schema = z.object({
  accountType: z.enum(["individual", "organisation"]),
  displayName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(10).max(72),
  schoolName: z.string().trim().max(120).optional(),
  requestedRole: z.enum(["CLUB_MEMBER", "CLUB_PRESIDENT", "CLUB_PATRON"]).optional(),
  organisationName: z.string().trim().min(2).max(160).optional(),
  organisationWebsite: z.string().trim().url().max(300).optional().or(z.literal("")),
  organisationDistrict: z.string().trim().max(100).optional(),
  organisationDescription: z.string().trim().max(1000).optional(),
});

export async function POST(request: NextRequest) {
  if (!process.env.HERE_POSTGRES_PRISMA_URL || !process.env.AUTH_SECRET) {
    return NextResponse.json({ error: "Registration is temporarily unavailable while the platform is being configured." }, { status: 503 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the registration details and try again." }, { status: 400 });
  const data = parsed.data;
  if (Buffer.byteLength(data.password, "utf8") > 72) return NextResponse.json({ error: "Password is too long. Use no more than 72 bytes." }, { status: 400 });
  const email = data.email.toLowerCase();
  try {
    if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
      return NextResponse.json({ error: "An account with this email already exists. Try signing in." }, { status: 409 });
    }
    const passwordHash = await hash(data.password, 12);
    if (data.accountType === "organisation") {
      if (!data.organisationName) return NextResponse.json({ error: "Organisation name is required." }, { status: 400 });
      const user = await prisma.$transaction(async (tx) => {
        const organisation = await tx.organisation.create({
          data: {
            name: data.organisationName!,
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
      return NextResponse.json({ message: "Your organisation application has been received. Access will be enabled after verification.", accountId: user.id, status: "PENDING" }, { status: 201 });
    }
    const user = await prisma.user.create({
      data: {
        email, displayName: data.displayName, passwordHash,
        role: "CLUB_MEMBER", requestedRole: data.requestedRole || "CLUB_MEMBER",
        schoolName: data.schoolName || null, status: "PENDING",
      },
      select: { id: true },
    });
    return NextResponse.json({ message: "Your account has been created and is awaiting school and account verification.", accountId: user.id, status: "PENDING" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not complete registration. Please try again later." }, { status: 500 });
  }
}
