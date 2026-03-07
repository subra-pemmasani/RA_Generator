import { RiskAssessmentEntity } from "@/domain/entities/risk-assessment";

export interface AssessmentRepository {
  create(entity: Omit<RiskAssessmentEntity, "id" | "revision">): Promise<RiskAssessmentEntity>;
  findById(id: string): Promise<RiskAssessmentEntity | null>;
}
