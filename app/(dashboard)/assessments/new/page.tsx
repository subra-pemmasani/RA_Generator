"use client";

import { useState } from "react";

type LineItem = { hazardId: string; controlId: string; likelihood: number; severity: number; notes: string };

export default function NewAssessmentPage() {
  const [title, setTitle] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [location, setLocation] = useState("");
  const [assessorId, setAssessorId] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([{ hazardId: "", controlId: "", likelihood: 1, severity: 1, notes: "" }]);

  async function submit() {
    const payload = { title, departmentId, location, assessorId, lineItems };
    const res = await fetch("/api/assessments", { method: "POST", body: JSON.stringify(payload) });
    if (!res.ok) {
      alert("Failed to save assessment");
      return;
    }
    alert("Assessment created");
  }

  return (
    <section className="card space-y-3">
      <h2 className="text-xl font-semibold">Create Risk Assessment</h2>
      <div className="grid grid-cols-2 gap-2">
        <input placeholder="Title" className="rounded border p-2" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Location" className="rounded border p-2" value={location} onChange={(e) => setLocation(e.target.value)} />
        <input placeholder="Department ID" className="rounded border p-2" value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} />
        <input placeholder="Assessor ID" className="rounded border p-2" value={assessorId} onChange={(e) => setAssessorId(e.target.value)} />
      </div>
      {lineItems.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 gap-2 rounded border p-2">
          <input placeholder="Hazard ID" className="rounded border p-2" value={item.hazardId} onChange={(e) => {
            const next = [...lineItems];
            next[idx].hazardId = e.target.value;
            setLineItems(next);
          }} />
          <input placeholder="Control ID" className="rounded border p-2" value={item.controlId} onChange={(e) => {
            const next = [...lineItems];
            next[idx].controlId = e.target.value;
            setLineItems(next);
          }} />
          <input placeholder="Likelihood" type="number" className="rounded border p-2" value={item.likelihood} onChange={(e) => {
            const next = [...lineItems];
            next[idx].likelihood = Number(e.target.value);
            setLineItems(next);
          }} />
          <input placeholder="Severity" type="number" className="rounded border p-2" value={item.severity} onChange={(e) => {
            const next = [...lineItems];
            next[idx].severity = Number(e.target.value);
            setLineItems(next);
          }} />
          <input placeholder="Notes" className="rounded border p-2" value={item.notes} onChange={(e) => {
            const next = [...lineItems];
            next[idx].notes = e.target.value;
            setLineItems(next);
          }} />
        </div>
      ))}
      <div className="flex gap-2">
        <button onClick={() => setLineItems([...lineItems, { hazardId: "", controlId: "", likelihood: 1, severity: 1, notes: "" }])} className="rounded border px-4 py-2">Add line</button>
        <button onClick={submit} className="rounded bg-brand-500 px-4 py-2 text-white">Save</button>
      </div>
    </section>
  );
}
