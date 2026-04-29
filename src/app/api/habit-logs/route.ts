import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { z } from "zod";

const logSchema = z.object({
  habitId: z.string(),
  completed: z.boolean(),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const validatedData = logSchema.parse(body);

    // Check if already logged for today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingLog = await prisma.habitLog.findFirst({
      where: {
        habitId: validatedData.habitId,
        date: {
          gte: today,
        },
      },
    });

    if (existingLog && validatedData.completed) {
      return NextResponse.json({ error: "Habit already completed today" }, { status: 400 });
    }

    const log = await prisma.habitLog.create({
      data: {
        habitId: validatedData.habitId,
        completed: validatedData.completed,
      },
    });

    // Update streak if completed
    if (validatedData.completed) {
      const habit = await prisma.habit.findUnique({ where: { id: validatedData.habitId } });
      if (habit) {
        await prisma.habit.update({
          where: { id: habit.id },
          data: { streak: { increment: 1 } },
        });
      }
    }

    return NextResponse.json(log, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}