export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db/prisma";

export default async function AssessmentEditPage({ params }: { params: { id: string } }) {
  const assessment = await prisma.riskAssessment.findUnique({ where: { id: params.id } });
  if (!assessment) return <div className="card">Not found</div>;

  return (
    <section className="card space-y-3">
      <h2 className="text-xl font-semibold">Edit Assessment</h2>
      <p className="text-sm text-slate-500">Implement update endpoint and optimistic concurrency as next phase extension.</p>
      <div className="grid grid-cols-2 gap-2">
        <input className="rounded border p-2" defaultValue={assessment.title} />
        <input className="rounded border p-2" defaultValue={assessment.location} />
      </div>
      <button className="rounded bg-brand-500 px-4 py-2 text-white">Save Revision</button>
    </section>
  );
}
