import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import { z } from "zod";

const goalSchema = z.object({
  type: z.string().min(1),
  title: z.string().min(2),
  target: z.number().positive(),
  current: z.number().min(0),
  unit: z.string().min(1),
  deadline: z.string(),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const goals = await db.fitnessGoal.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(goals);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  try {
    const body = await req.json();
    const data = goalSchema.parse(body);
    const goal = await db.fitnessGoal.create({
      data: { ...data, userId, target: data.target, current: data.current, deadline: new Date(data.deadline) },
    });
    return NextResponse.json(goal, { status: 201 });
  } catch (e: any) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0]?.message || "Invalid input" }, { status: 400 });
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  try {
    const { id, current, status } = await req.json();
    const goal = await db.fitnessGoal.findFirst({ where: { id, userId } });
    if (!goal) return NextResponse.json({ error: "Goal not found" }, { status: 404 });
    const updated = await db.fitnessGoal.update({
      where: { id },
      data: { ...(current !== undefined && { current }), ...(status && { status }) },
    });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const { id } = await req.json();
  const goal = await db.fitnessGoal.findFirst({ where: { id, userId } });
  if (!goal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await db.fitnessGoal.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
