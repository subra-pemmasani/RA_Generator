export type RiskLineEntity = {
  hazardId: string;
  controlId: string;
  likelihood: number;
  severity: number;
  score: number;
  rating: string;
};

export type RiskAssessmentEntity = {
  id: string;
  title: string;
  location: string;
  departmentId: string;
  assessorId: string;
  revision: number;
  lineItems: RiskLineEntity[];
};
