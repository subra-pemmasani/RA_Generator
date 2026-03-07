import { AssessmentRepository } from "@/domain/repositories/assessment-repository";
import { RiskAssessmentEntity } from "@/domain/entities/risk-assessment";
import { prisma } from "@/lib/db/prisma";

export class PrismaAssessmentRepository implements AssessmentRepository {
  async create(entity: Omit<RiskAssessmentEntity, "id" | "revision">): Promise<RiskAssessmentEntity> {
    const created = await prisma.riskAssessment.create({
      data: {
        title: entity.title,
        location: entity.location,
        departmentId: entity.departmentId,
        assessorId: entity.assessorId,
        lineItems: { createMany: { data: entity.lineItems.map((line) => ({ ...line, residualLikelihood: line.likelihood, residualSeverity: line.severity, notes: "" })) } }
      },
      include: { lineItems: true }
    });
    return {
      id: created.id,
      title: created.title,
      location: created.location,
      departmentId: created.departmentId,
      assessorId: created.assessorId,
      revision: created.revision,
      lineItems: created.lineItems.map((i) => ({ hazardId: i.hazardId, controlId: i.controlId, likelihood: i.likelihood, severity: i.severity, score: i.score, rating: i.rating }))
    };
  }

  async findById(id: string): Promise<RiskAssessmentEntity | null> {
    const row = await prisma.riskAssessment.findUnique({ where: { id }, include: { lineItems: true } });
    if (!row) return null;
    return {
      id: row.id,
      title: row.title,
      location: row.location,
      departmentId: row.departmentId,
      assessorId: row.assessorId,
      revision: row.revision,
      lineItems: row.lineItems.map((i) => ({ hazardId: i.hazardId, controlId: i.controlId, likelihood: i.likelihood, severity: i.severity, score: i.score, rating: i.rating }))
    };
  }
}
