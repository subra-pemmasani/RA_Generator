export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

type Resource = "hazards" | "departments" | "controls" | "roles";

export async function GET(_: NextRequest, { params }: { params: { resource: Resource } }) {
  switch (params.resource) {
    case "hazards":
      return NextResponse.json({ data: await prisma.hazard.findMany() });
    case "departments":
      return NextResponse.json({ data: await prisma.department.findMany() });
    case "controls":
      return NextResponse.json({ data: await prisma.controlMeasure.findMany() });
    case "roles":
      return NextResponse.json({ data: await prisma.user.findMany() });
    default:
      return NextResponse.json({ error: "Invalid resource" }, { status: 404 });
  }
}

export async function POST(req: NextRequest, { params }: { params: { resource: Resource } }) {
  const payload = await req.json();

  switch (params.resource) {
    case "hazards":
      return NextResponse.json({ data: await prisma.hazard.create({ data: payload }) }, { status: 201 });
    case "departments":
      return NextResponse.json({ data: await prisma.department.create({ data: payload }) }, { status: 201 });
    case "controls":
      return NextResponse.json({ data: await prisma.controlMeasure.create({ data: payload }) }, { status: 201 });
    case "roles":
      return NextResponse.json({ data: await prisma.user.create({ data: payload }) }, { status: 201 });
    default:
      return NextResponse.json({ error: "Invalid resource" }, { status: 404 });
  }
}
