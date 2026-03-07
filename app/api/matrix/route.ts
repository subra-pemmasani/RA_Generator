export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const data = await prisma.riskMatrixSetting.findMany({ orderBy: { scoreMin: "asc" } });
  return NextResponse.json({ data });
}

export async function PUT(req: NextRequest) {
  const rows = await req.json();
  await prisma.$transaction([
    prisma.riskMatrixSetting.deleteMany(),
    prisma.riskMatrixSetting.createMany({ data: rows })
  ]);
  return NextResponse.json({ ok: true });
}
