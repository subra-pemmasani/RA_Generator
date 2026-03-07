import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

const map = {
  hazards: prisma.hazard,
  departments: prisma.department,
  controls: prisma.controlMeasure,
  roles: prisma.user
} as const;

export async function GET(_: NextRequest, { params }: { params: { resource: keyof typeof map } }) {
  const model = map[params.resource];
  if (!model) return NextResponse.json({ error: "Invalid resource" }, { status: 404 });
  const data = await model.findMany();
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest, { params }: { params: { resource: keyof typeof map } }) {
  const model = map[params.resource];
  if (!model) return NextResponse.json({ error: "Invalid resource" }, { status: 404 });
  const payload = await req.json();
  const data = await model.create({ data: payload });
  return NextResponse.json({ data }, { status: 201 });
}
