import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const data = await req.formData();
  const file = data.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "Missing file" }, { status: 400 });
  const buffer = await file.arrayBuffer();

  // Parsing can be expanded to full upsert logic per organization import policy.
  return NextResponse.json({ ok: true, bytes: buffer.byteLength });
}
