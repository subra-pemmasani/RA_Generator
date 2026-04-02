import { Router } from 'express';
import { calculateRpn } from '../utils/riskCalculator.js';

const router = Router();

router.post('/calculate-rpn', (req, res) => {
  const { likelihood, severity } = req.body;
  res.json({ rpn: calculateRpn(likelihood, severity) });
});

router.post('/generate', (req, res) => {
  const { activityId, subActivityId, entries = [] } = req.body;

  const normalizedEntries = entries.map((entry) => ({
    ...entry,
    rpn: calculateRpn(entry.likelihood, entry.severity),
    residualRpn: calculateRpn(entry.residualLikelihood, entry.residualSeverity)
  }));

  res.json({
    activityId,
    subActivityId,
    generatedAt: new Date().toISOString(),
    entries: normalizedEntries
  });
});

export default router;
