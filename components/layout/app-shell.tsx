import Link from "next/link";
import { ReactNode } from "react";

const links = [
  { href: "/assessments/new", label: "Assessments" },
  { href: "/matrix", label: "Risk Matrix" },
  { href: "/admin/hazards", label: "Hazards" },
  { href: "/admin/controls", label: "Controls" },
  { href: "/admin/departments", label: "Departments" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <h1 className="font-semibold">Risk Assessment Generator</h1>
          <nav className="flex gap-3 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-slate-600 hover:text-brand-700">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-6">{children}</main>
    </div>
  );
}
