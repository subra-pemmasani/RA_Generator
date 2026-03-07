export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { generateAssessmentPdf } from "@/infrastructure/exporters/pdf-exporter";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const assessment = await prisma.riskAssessment.findUnique({
    where: { id: body.assessmentId },
    include: { lineItems: { include: { hazard: true } } }
  });

  if (!assessment) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const pdf = generateAssessmentPdf(assessment, body.template);

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=assessment-${assessment.id}.pdf`
    }
  });
}
