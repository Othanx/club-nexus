import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.status !== "ACTIVE") {
    return NextResponse.json({ error: "An active member account is required." }, { status: 401 });
  }

  const clubs = await prisma.club.findMany({
    orderBy: [{ school: { name: "asc" } }, { name: "asc" }],
    include: {
      school: { select: { name: true, district: true, verifiedAt: true } },
      memberships: { where: { userId: user.id, active: true }, select: { id: true } },
      communityMembers: { where: { userId: user.id, active: true }, select: { id: true } },
      _count: { select: { memberships: true, communityMembers: true } },
    },
  });

  return NextResponse.json({
    clubs: clubs.map((club) => ({
      id: club.id,
      name: club.name,
      category: club.category,
      description: club.description,
      school: club.school.name,
      district: club.school.district,
      schoolVerified: Boolean(club.school.verifiedAt),
      localMember: club.memberships.length > 0,
      networkMember: club.communityMembers.length > 0,
      localCount: club._count.memberships,
      networkCount: club._count.communityMembers,
    })),
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.status !== "ACTIVE") {
    return NextResponse.json({ error: "An active member account is required." }, { status: 401 });
  }

  const payload = await request.json().catch(() => null);
  const clubId = typeof payload?.clubId === "string" ? payload.clubId : "";
  if (!clubId) return NextResponse.json({ error: "Choose a club first." }, { status: 400 });

  const club = await prisma.club.findUnique({ where: { id: clubId }, select: { id: true } });
  if (!club) return NextResponse.json({ error: "Club not found." }, { status: 404 });

  await prisma.clubCommunityMembership.upsert({
    where: { userId_clubId: { userId: user.id, clubId } },
    create: { userId: user.id, clubId, active: true },
    update: { active: true },
  });

  return NextResponse.json({ success: true, message: "You joined this club's network community." });
}
