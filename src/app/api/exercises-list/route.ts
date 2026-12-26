import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const exercises = await db.exercise.findMany({
    select: { id: true, name: true, muscleGroup: true, equipment: true },
    orderBy: [{ muscleGroup: "asc" }, { name: "asc" }],
  });
  return NextResponse.json(exercises);
}
