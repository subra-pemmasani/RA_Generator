import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-bold text-brand-700">Risk Assessment Generator</h1>
      <p className="max-w-2xl text-slate-600">
        A production-ready platform for managing risk assessments with configurable matrices,
        versioning, imports/exports, and audit history.
      </p>
      <div className="flex gap-3">
        <Link className="rounded-lg bg-brand-500 px-4 py-2 font-medium text-white" href="/login">
          Sign In
        </Link>
        <Link className="rounded-lg border border-slate-300 px-4 py-2 font-medium" href="/assessments/new">
          New Assessment
        </Link>
      </div>
    </main>
  );
}
