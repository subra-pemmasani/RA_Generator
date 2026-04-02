import { useEffect, useState } from 'react';
import { getHazards } from '../data/api';
import PageTitle from '../components/PageTitle';

export default function HazardLibraryPage() {
  const [hazards, setHazards] = useState([]);

  useEffect(() => {
    getHazards().then(setHazards);
  }, []);

  return (
    <section>
      <PageTitle title="Hazard Library" subtitle="Hazard descriptions, consequences, and existing controls." />
      <div className="card-grid">
        {hazards.map((hazard) => (
          <article key={hazard.id} className="card">
            <h3>{hazard.title}</h3>
            <p><strong>Description:</strong> {hazard.description}</p>
            <p><strong>Consequences:</strong> {hazard.consequences}</p>
            <p><strong>Existing Controls:</strong> {hazard.existingControls}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
