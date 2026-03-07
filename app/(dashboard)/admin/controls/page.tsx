export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db/prisma";

export default async function ControlsPage() {
  const controls = await prisma.controlMeasure.findMany({ orderBy: { code: "asc" } });
  return (
    <section className="card">
      <h2 className="mb-4 text-xl font-semibold">Control Measures</h2>
      <ul className="space-y-2 text-sm">
        {controls.map((c) => (
          <li key={c.id} className="rounded border p-3">{c.code} · {c.name} ({c.category})</li>
        ))}
      </ul>
    </section>
  );
}
