export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db/prisma";

export default async function HazardsPage() {
  const hazards = await prisma.hazard.findMany({ orderBy: { code: "asc" } });
  return (
    <section className="card">
      <h2 className="mb-4 text-xl font-semibold">Hazard Master Data</h2>
      <table className="w-full text-sm">
        <thead><tr><th className="text-left">Code</th><th className="text-left">Name</th><th className="text-left">Description</th></tr></thead>
        <tbody>
          {hazards.map((h) => (
            <tr key={h.id} className="border-t"><td>{h.code}</td><td>{h.name}</td><td>{h.description}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
