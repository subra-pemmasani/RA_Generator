export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/db/prisma";

export default async function AssessmentViewPage({ params }: { params: { id: string } }) {
  const assessment = await prisma.riskAssessment.findUnique({
    where: { id: params.id },
    include: { lineItems: { include: { hazard: true, control: true } }, revisions: true, audits: true }
  });

  if (!assessment) return <div className="card">Assessment not found</div>;

  return (
    <section className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-semibold">{assessment.title}</h2>
        <p className="text-sm text-slate-500">Revision {assessment.revision} · {assessment.status}</p>
        <div className="mt-2 flex gap-2">
          <Link href={`/assessments/${assessment.id}/edit`} className="rounded border px-3 py-1 text-sm">Edit</Link>
          <a href={`/api/export/excel?id=${assessment.id}`} className="rounded border px-3 py-1 text-sm">Export Excel</a>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-2 font-semibold">PDF Template GUI</h3>
        <form action="/api/export/pdf-template" method="post" className="grid grid-cols-4 gap-2">
          <input type="hidden" name="assessmentId" value={assessment.id} />
          <input name="template.companyName" placeholder="Company Name" className="rounded border p-2" defaultValue="Acme Corp" />
          <input name="template.headingColor" placeholder="#1d4ed8" className="rounded border p-2" defaultValue="#1d4ed8" />
          <select name="template.includeLogo" className="rounded border p-2"><option value="true">Logo On</option><option value="false">Logo Off</option></select>
          <button className="rounded bg-brand-500 px-4 py-2 text-white">Generate PDF</button>
        </form>
      </div>

      <div className="card">
        <h3 className="mb-2 font-semibold">Line Items</h3>
        <ul className="space-y-2 text-sm">
          {assessment.lineItems.map((item) => (
            <li key={item.id} className="rounded border p-2">
              {item.hazard.name} · {item.control.name} · Score {item.score} ({item.rating})
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-2 font-semibold">Revisions</h3>
          <ul className="text-sm">{assessment.revisions.map((r) => <li key={r.id}>Rev {r.revision} at {new Date(r.changedAt).toLocaleString()}</li>)}</ul>
        </div>
        <div className="card">
          <h3 className="mb-2 font-semibold">Audit Trail</h3>
          <ul className="text-sm">{assessment.audits.map((a) => <li key={a.id}>{a.action} at {new Date(a.createdAt).toLocaleString()}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
