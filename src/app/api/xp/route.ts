import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { XP_VALUES } from "@/lib/xp";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { source, amount, metadata } = body;

    // Calculate XP based on source if amount is not provided
    let xpGain = amount;
    if (!xpGain && source === "task_complete") {
      const priority = metadata?.priority || "P3";
      xpGain = XP_VALUES.TASK_COMPLETE[priority as keyof typeof XP_VALUES.TASK_COMPLETE];
    } else if (!xpGain && source === "habit_complete") {
      xpGain = XP_VALUES.HABIT_COMPLETE;
    } else if (!xpGain) {
      xpGain = 0;
    }

    const userId = (session.user as any).id;
    
    // 1. Create XP Event
    const xpEvent = await prisma.xPEvent.create({
      data: {
        userId,
        source,
        amount: xpGain,
      },
    });

    // 2. Update User XP and Rank
    const user = await prisma.user.findUnique({ where: { id: userId } });
    const newXp = (user?.xp || 0) + xpGain;
    
    // Calculate new rank (this could be a helper function)
    const RANKS = [
      { name: "Rookie", minXp: 0 },
      { name: "Explorer", minXp: 500 },
      { name: "Achiever", minXp: 1500 },
      { name: "Warrior", minXp: 3500 },
      { name: "Champion", minXp: 7000 },
      { name: "Legend", minXp: 12000 },
      { name: "Myth", minXp: 20000 },
    ];
    const newRank = [...RANKS].reverse().find(r => newXp >= r.minXp)?.name || "Rookie";

    await prisma.user.update({
      where: { id: userId },
      data: { 
        xp: newXp,
        rank: newRank
      },
    });

    return NextResponse.json({ 
      xpGained: xpGain, 
      totalXp: newXp, 
      rank: newRank,
      event: xpEvent 
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}