import { useEffect, useState } from 'react';
import { getActivities, getMappings, getHazards } from '../data/api';
import PageTitle from '../components/PageTitle';

export default function ActivityHazardMappingPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    Promise.all([getActivities(), getMappings(), getHazards()]).then(([activities, mappings, hazards]) => {
      const activityMap = new Map(activities.map((activity) => [activity.id, activity]));
      const hazardMap = new Map(hazards.map((hazard) => [hazard.id, hazard.title]));

      setRows(
        mappings.map((mapping) => {
          const activity = activityMap.get(mapping.activityId);
          const subActivity = activity?.subActivities.find((sub) => sub.id === mapping.subActivityId);
          return {
            id: `${mapping.activityId}-${mapping.subActivityId}`,
            activity: activity?.name || mapping.activityId,
            subActivity: subActivity?.name || mapping.subActivityId,
            hazards: mapping.hazardIds.map((id) => hazardMap.get(id) || id)
          };
        })
      );
    });
  }, []);

  return (
    <section>
      <PageTitle title="Activity-Hazard Mapping" subtitle="Shows how hazards are auto-linked to selected activities." />
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Activity</th><th>Sub-Activity</th><th>Mapped Hazards</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.activity}</td>
                <td>{row.subActivity}</td>
                <td>{row.hazards.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
