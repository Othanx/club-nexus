import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const configured = Boolean(process.env.HERE_POSTGRES_PRISMA_URL && process.env.AUTH_SECRET && process.env.FOUNDER_EMAIL);
  if (!configured) {
    return NextResponse.json({ status: "configuration_required", database: "not_checked", requiredConfiguration: false }, { status: 503 });
  }
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", database: "connected", requiredConfiguration: true });
  } catch {
    return NextResponse.json({ status: "database_unavailable", database: "unavailable", requiredConfiguration: true }, { status: 503 });
  }
}
