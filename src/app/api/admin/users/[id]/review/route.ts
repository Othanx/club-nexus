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
    const target = await prisma.user.findUnique({ where: { id }, select: { id: true, status: true, displayName: true, role: true, requestedRole: true, organisationId: true } });
    if (!target || target.status !== "PENDING" || target.organisationId || target.requestedRole !== "CLUB_PRESIDENT") return NextResponse.json({ error: "Only pending Club President applications can be reviewed here." }, { status: 409 });
    const status = parsed.data.decision === "APPROVE" ? "ACTIVE" : "SUSPENDED";
    await prisma.$transaction(async (tx) => {
      await tx.user.update({ where: { id }, data: { status, role: parsed.data.decision === "APPROVE" ? "CLUB_PRESIDENT" : target.role } });
      await tx.auditLog.create({ data: { actorId: actor.id, action: `MEMBER_${parsed.data.decision}`, targetType: "User", targetId: id, metadata: { displayName: target.displayName, requestedRole: target.requestedRole } } });
    });
    return NextResponse.json({ message: status === "ACTIVE" ? "Member account approved. Claimed school leadership roles still require separate verification." : "Member application rejected." });
  } catch {
    return NextResponse.json({ error: "Could not update this account. Try again." }, { status: 500 });
  }
}
