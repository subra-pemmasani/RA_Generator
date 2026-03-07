export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db/prisma";

export default async function DepartmentsPage() {
  const departments = await prisma.department.findMany({ orderBy: { code: "asc" } });
  return (
    <section className="card">
      <h2 className="mb-4 text-xl font-semibold">Departments</h2>
      <div className="grid gap-2">
        {departments.map((d) => <div className="rounded border p-3 text-sm" key={d.id}>{d.code} - {d.name}</div>)}
      </div>
    </section>
  );
}
