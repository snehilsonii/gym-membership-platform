import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const logs = await db.workoutLog.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    include: { exercise: true },
    take: 50,
  });
  return NextResponse.json(logs);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  try {
    const { exerciseId, sets, reps, weight, duration, notes } = await req.json();
    if (!exerciseId || !sets || !reps) {
      return NextResponse.json({ error: "exerciseId, sets, and reps are required" }, { status: 400 });
    }
    const log = await db.workoutLog.create({
      data: {
        userId,
        exerciseId,
        sets: Number(sets),
        reps: Number(reps),
        weight: Number(weight) || 0,
        duration: duration ? Number(duration) : null,
        notes: notes || null,
        date: new Date(),
      },
      include: { exercise: true },
    });
    return NextResponse.json(log, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
