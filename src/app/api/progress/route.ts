import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const entries = await db.progressEntry.findMany({
    where: { userId },
    orderBy: { date: "asc" },
  });
  return NextResponse.json(entries);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  try {
    const body = await req.json();
    if (!body.weight) return NextResponse.json({ error: "Weight is required" }, { status: 400 });
    const entry = await db.progressEntry.create({
      data: {
        userId,
        weight: Number(body.weight),
        bodyFat: body.bodyFat ? Number(body.bodyFat) : null,
        chest: body.chest ? Number(body.chest) : null,
        waist: body.waist ? Number(body.waist) : null,
        hips: body.hips ? Number(body.hips) : null,
        biceps: body.biceps ? Number(body.biceps) : null,
        thighs: body.thighs ? Number(body.thighs) : null,
        notes: body.notes || null,
        date: new Date(),
      },
    });
    return NextResponse.json(entry, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
