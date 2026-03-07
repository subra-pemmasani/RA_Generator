import { AssessmentRepository } from "@/domain/repositories/assessment-repository";
import { calculateRiskScore, riskBand } from "@/lib/services/risk-calculator";

export class CreateAssessmentUseCase {
  constructor(private repo: AssessmentRepository) {}

  async execute(input: {
    title: string;
    location: string;
    departmentId: string;
    assessorId: string;
    lineItems: Array<{ hazardId: string; controlId: string; likelihood: number; severity: number }>;
  }) {
    const computed = input.lineItems.map((item) => {
      const score = calculateRiskScore(item.likelihood, item.severity);
      return { ...item, score, rating: riskBand(score) };
    });

    return this.repo.create({ ...input, lineItems: computed });
  }
}
