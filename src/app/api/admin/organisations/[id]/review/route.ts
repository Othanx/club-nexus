import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const schema = z.object({ decision: z.enum(["APPROVE", "REJECT"]) });

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const actor = await getCurrentUser();
  if (!actor || !["FOUNDER", "DEPUTY_ADMIN", "COMMITTEE_ADMIN"].includes(actor.role) || actor.status !== "ACTIVE") {
    return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  }
  const { id } = await context.params;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid review decision." }, { status: 400 });
  try {
    const organisation = await prisma.organisation.findUnique({ where: { id }, select: { id: true, status: true, name: true } });
    if (!organisation || organisation.status !== "PENDING") return NextResponse.json({ error: "This organisation is no longer awaiting review." }, { status: 409 });
    const status = parsed.data.decision === "APPROVE" ? "APPROVED" : "REJECTED";
    await prisma.$transaction(async (tx) => {
      await tx.organisation.update({ where: { id }, data: { status, verifiedAt: status === "APPROVED" ? new Date() : null } });
      await tx.user.updateMany({ where: { organisationId: id }, data: { status: status === "APPROVED" ? "ACTIVE" : "SUSPENDED" } });
      await tx.auditLog.create({ data: { actorId: actor.id, action: `ORGANISATION_${status}`, targetType: "Organisation", targetId: id, metadata: { organisationName: organisation.name } } });
    });
    return NextResponse.json({ message: status === "APPROVED" ? "Organisation verified and account activated." : "Organisation application rejected." });
  } catch {
    return NextResponse.json({ error: "Could not update this organisation. Try again." }, { status: 500 });
  }
}
