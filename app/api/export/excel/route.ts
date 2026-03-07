export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { exportAssessmentWorkbook } from "@/infrastructure/exporters/excel-exporter";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const assessment = await prisma.riskAssessment.findUnique({
    where: { id },
    include: { lineItems: { include: { hazard: true, control: true } } }
  });
  if (!assessment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const file = await exportAssessmentWorkbook(assessment);
  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename=assessment-${assessment.id}.xlsx`
    }
  });
}
