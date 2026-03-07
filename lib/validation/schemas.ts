import { z } from "zod";

export const riskLineItemSchema = z.object({
  hazardId: z.string().min(1),
  controlId: z.string().min(1),
  likelihood: z.number().int().min(1).max(5),
  severity: z.number().int().min(1).max(5),
  notes: z.string().default("")
});

export const assessmentSchema = z.object({
  title: z.string().min(3),
  departmentId: z.string().min(1),
  location: z.string().min(1),
  assessorId: z.string().min(1),
  lineItems: z.array(riskLineItemSchema).min(1)
});

export type AssessmentInput = z.infer<typeof assessmentSchema>;
