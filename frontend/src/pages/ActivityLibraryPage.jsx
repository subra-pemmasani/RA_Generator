import { useEffect, useState } from 'react';
import { getActivities } from '../data/api';
import PageTitle from '../components/PageTitle';

export default function ActivityLibraryPage() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    getActivities().then(setActivities);
  }, []);

  return (
    <section>
      <PageTitle title="Activity Library" subtitle="Activities and sub-activities from sample JSON data." />
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Activity</th><th>Sub-Activities</th></tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity.id}>
                <td>{activity.name}</td>
                <td>{activity.subActivities.map((item) => item.name).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
