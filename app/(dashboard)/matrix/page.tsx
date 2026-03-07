"use client";

import { useEffect, useState } from "react";

type Row = { scoreMin: number; scoreMax: number; ratingLabel: string; ratingColor: string; actionGuidance: string };

export default function MatrixPage() {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    fetch("/api/matrix").then((r) => r.json()).then((d) => setRows(d.data ?? []));
  }, []);

  async function save() {
    await fetch("/api/matrix", { method: "PUT", body: JSON.stringify(rows) });
    alert("Matrix saved");
  }

  return (
    <section className="card space-y-4">
      <h2 className="text-xl font-semibold">Configurable Risk Matrix</h2>
      <p className="text-sm text-slate-600">Matrix bands are persisted in PostgreSQL and can be changed without redeployments.</p>
      <div className="space-y-2">
        {rows.map((row, idx) => (
          <div className="grid grid-cols-5 gap-2" key={idx}>
            <input className="rounded border p-2" value={row.scoreMin} onChange={(e) => {
              const copy = [...rows];
              copy[idx].scoreMin = Number(e.target.value);
              setRows(copy);
            }}/>
            <input className="rounded border p-2" value={row.scoreMax} onChange={(e) => {
              const copy = [...rows];
              copy[idx].scoreMax = Number(e.target.value);
              setRows(copy);
            }}/>
            <input className="rounded border p-2" value={row.ratingLabel} onChange={(e) => {
              const copy = [...rows];
              copy[idx].ratingLabel = e.target.value;
              setRows(copy);
            }}/>
            <input className="rounded border p-2" value={row.ratingColor} onChange={(e) => {
              const copy = [...rows];
              copy[idx].ratingColor = e.target.value;
              setRows(copy);
            }}/>
            <input className="rounded border p-2" value={row.actionGuidance} onChange={(e) => {
              const copy = [...rows];
              copy[idx].actionGuidance = e.target.value;
              setRows(copy);
            }}/>
          </div>
        ))}
      </div>
      <button onClick={save} className="rounded bg-brand-500 px-4 py-2 text-white">Save Matrix</button>
    </section>
  );
}
