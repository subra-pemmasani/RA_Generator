export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db/prisma";

export default async function RolesPage() {
  const users = await prisma.user.findMany({ orderBy: { email: "asc" } });
  return (
    <section className="card">
      <h2 className="mb-4 text-xl font-semibold">User Role Assignment</h2>
      <table className="w-full text-sm">
        <thead><tr><th className="text-left">Name</th><th className="text-left">Email</th><th className="text-left">Role</th></tr></thead>
        <tbody>
          {users.map((user) => <tr className="border-t" key={user.id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td></tr>)}
        </tbody>
      </table>
    </section>
  );
}
