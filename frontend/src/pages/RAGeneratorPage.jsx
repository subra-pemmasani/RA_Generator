import { useEffect, useMemo, useState } from 'react';
import PageTitle from '../components/PageTitle';
import { getActivities, getHazardsForSelection } from '../data/api';

function riskScore(likelihood, severity) {
  return Number(likelihood || 0) * Number(severity || 0);
}

export default function RAGeneratorPage() {
  const [activities, setActivities] = useState([]);
  const [activityId, setActivityId] = useState('');
  const [subActivityId, setSubActivityId] = useState('');
  const [hazardRows, setHazardRows] = useState([]);

  useEffect(() => {
    getActivities().then((data) => {
      setActivities(data);
      if (data[0]) {
        setActivityId(data[0].id);
        setSubActivityId(data[0].subActivities[0]?.id || '');
      }
    });
  }, []);

  const selectedActivity = useMemo(() => activities.find((item) => item.id === activityId), [activities, activityId]);

  useEffect(() => {
    if (!activityId || !subActivityId) return;

    getHazardsForSelection(activityId, subActivityId).then((hazards) => {
      setHazardRows(
        hazards.map((hazard) => ({
          ...hazard,
          likelihood: 1,
          severity: 1,
          additionalControls: '',
          residualLikelihood: 1,
          residualSeverity: 1
        }))
      );
    });
  }, [activityId, subActivityId]);

  function updateRow(id, key, value) {
    setHazardRows((prev) => prev.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  }

  return (
    <section>
      <PageTitle title="RA Generator" subtitle="Select activity and complete risk scoring from 1 to 5." />

      <div className="form-grid">
        <label>
          Activity
          <select value={activityId} onChange={(e) => {
            setActivityId(e.target.value);
            const next = activities.find((item) => item.id === e.target.value);
            setSubActivityId(next?.subActivities[0]?.id || '');
          }}>
            {activities.map((activity) => <option key={activity.id} value={activity.id}>{activity.name}</option>)}
          </select>
        </label>

        <label>
          Sub-Activity
          <select value={subActivityId} onChange={(e) => setSubActivityId(e.target.value)}>
            {selectedActivity?.subActivities.map((sub) => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
          </select>
        </label>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Hazard</th><th>Consequences</th><th>Existing Controls</th><th>L</th><th>S</th><th>RPN</th><th>Additional Controls</th><th>Residual L</th><th>Residual S</th><th>Residual RPN</th>
            </tr>
          </thead>
          <tbody>
            {hazardRows.map((row) => (
              <tr key={row.id}>
                <td>{row.description}</td>
                <td>{row.consequences}</td>
                <td>{row.existingControls}</td>
                <td><input type="number" min="1" max="5" value={row.likelihood} onChange={(e) => updateRow(row.id, 'likelihood', e.target.value)} /></td>
                <td><input type="number" min="1" max="5" value={row.severity} onChange={(e) => updateRow(row.id, 'severity', e.target.value)} /></td>
                <td>{riskScore(row.likelihood, row.severity)}</td>
                <td><textarea value={row.additionalControls} onChange={(e) => updateRow(row.id, 'additionalControls', e.target.value)} /></td>
                <td><input type="number" min="1" max="5" value={row.residualLikelihood} onChange={(e) => updateRow(row.id, 'residualLikelihood', e.target.value)} /></td>
                <td><input type="number" min="1" max="5" value={row.residualSeverity} onChange={(e) => updateRow(row.id, 'residualSeverity', e.target.value)} /></td>
                <td>{riskScore(row.residualLikelihood, row.residualSeverity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
