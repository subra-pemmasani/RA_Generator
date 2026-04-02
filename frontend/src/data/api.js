const API_BASE = 'http://localhost:4000/api';

export async function getActivities() {
  const res = await fetch(`${API_BASE}/activities`);
  return res.json();
}

export async function getHazards() {
  const res = await fetch(`${API_BASE}/hazards`);
  return res.json();
}

export async function getMappings() {
  const res = await fetch(`${API_BASE}/mappings`);
  return res.json();
}

export async function getHazardsForSelection(activityId, subActivityId) {
  const params = new URLSearchParams({ activityId, subActivityId });
  const res = await fetch(`${API_BASE}/activity-hazards?${params}`);
  return res.json();
}
