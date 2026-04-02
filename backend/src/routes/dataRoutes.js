import { Router } from 'express';
import sampleData from '../data/sampleData.json' with { type: 'json' };

const router = Router();

router.get('/activities', (_req, res) => {
  res.json(sampleData.activities);
});

router.get('/hazards', (_req, res) => {
  res.json(sampleData.hazards);
});

router.get('/mappings', (_req, res) => {
  res.json(sampleData.activityHazardMappings);
});

router.get('/activity-hazards', (req, res) => {
  const { activityId, subActivityId } = req.query;

  const mapping = sampleData.activityHazardMappings.find(
    (item) => item.activityId === activityId && item.subActivityId === subActivityId
  );

  if (!mapping) {
    return res.json([]);
  }

  const hazards = sampleData.hazards.filter((hazard) => mapping.hazardIds.includes(hazard.id));
  return res.json(hazards);
});

export default router;
