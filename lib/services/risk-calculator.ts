export type RiskBand = "LOW" | "MEDIUM" | "HIGH" | "EXTREME";

export function calculateRiskScore(likelihood: number, severity: number) {
  return likelihood * severity;
}

export function riskBand(score: number): RiskBand {
  if (score <= 4) return "LOW";
  if (score <= 9) return "MEDIUM";
  if (score <= 16) return "HIGH";
  return "EXTREME";
}
