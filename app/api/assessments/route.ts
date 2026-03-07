export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { assessmentSchema } from "@/lib/validation/schemas";
import { calculateRiskScore, riskBand } from "@/lib/services/risk-calculator";

export async function GET() {
  const data = await prisma.riskAssessment.findMany({
    include: { department: true, assessor: true, lineItems: true },
    orderBy: { updatedAt: "desc" }
  });
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  try {
    const payload = assessmentSchema.parse(await req.json());

    const created = await prisma.$transaction(async (tx) => {
      const assessment = await tx.riskAssessment.create({
        data: {
          title: payload.title,
          location: payload.location,
          departmentId: payload.departmentId,
          assessorId: payload.assessorId
        }
      });

      const items = payload.lineItems.map((item) => {
        const score = calculateRiskScore(item.likelihood, item.severity);
        return {
          assessmentId: assessment.id,
          hazardId: item.hazardId,
          controlId: item.controlId,
          likelihood: item.likelihood,
          severity: item.severity,
          residualLikelihood: item.likelihood,
          residualSeverity: item.severity,
          score,
          rating: riskBand(score),
          notes: item.notes
        };
      });

      await tx.riskLineItem.createMany({ data: items });

      const snapshot = await tx.riskAssessment.findUnique({
        where: { id: assessment.id },
        include: { lineItems: true }
      });

      await tx.assessmentRevision.create({
        data: {
          assessmentId: assessment.id,
          revision: 1,
          snapshot: snapshot ?? {},
          changedById: payload.assessorId
        }
      });

      await tx.auditLog.create({
        data: {
          entityType: "RiskAssessment",
          entityId: assessment.id,
          action: "CREATE",
          payload: snapshot ?? {},
          assessmentId: assessment.id,
          performedById: payload.assessorId
        }
      });

      return assessment;
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request", detail: error instanceof Error ? error.message : "Unknown" },
      { status: 400 }
    );
  }
}
