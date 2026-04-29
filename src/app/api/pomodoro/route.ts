import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { z } from "zod";

const sessionSchema = z.object({
  duration: z.number(), // duration in minutes
  type: z.enum(["focus", "short_break", "long_break"]),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const validatedData = sessionSchema.parse(body);

    const pomodoroSession = await prisma.pomodoroSession.create({
      data: {
        userId: (session.user as any).id,
        ...validatedData,
        completed: true,
      },
    });

    return NextResponse.json(pomodoroSession, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const sessions = await prisma.pomodoroSession.findMany({
      where: { userId: (session.user as any).id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json(sessions);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}