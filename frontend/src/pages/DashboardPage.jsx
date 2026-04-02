import PageTitle from '../components/PageTitle';

export default function DashboardPage() {
  return (
    <section>
      <PageTitle title="Dashboard" subtitle="Version 1 overview and quick stats." />
      <div className="card-grid">
        <article className="card"><h3>Activities</h3><p>2 sample activities loaded.</p></article>
        <article className="card"><h3>Hazards</h3><p>3 sample hazards in library.</p></article>
        <article className="card"><h3>Mappings</h3><p>4 activity-hazard mappings configured.</p></article>
      </div>
    </section>
  );
}
