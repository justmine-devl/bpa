import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const userId = (session.user as any).id;

    // 1. Task Completion Rate
    const totalTasks = await prisma.task.count({ where: { userId } });
    const completedTasks = await prisma.task.count({ where: { userId, status: "Done" } });
    const taskCompletionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    // 2. Habit Consistency
    const habits = await prisma.habit.findMany({
      where: { userId },
      include: { logs: true },
    });
    
    let totalHabitLogs = 0;
    let totalPossibleLogs = 0;
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);

    habits.forEach(habit => {
      const logsInPeriod = habit.logs.filter(log => log.date >= thirtyDaysAgo);
      totalHabitLogs += logsInPeriod.length;
      totalPossibleLogs += 30; // 30 days * 1 habit
    });
    const habitConsistency = totalPossibleLogs > 0 ? (totalHabitLogs / totalPossibleLogs) * 100 : 0;

    // 3. Financial Health (Savings Rate)
    const transactions = await prisma.transaction.findMany({
      where: { userId },
    });
    const income = transactions
      .filter(t => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

    // 4. Focus Hours
    const pomodoroSessions = await prisma.pomodoroSession.findMany({
      where: { userId },
    });
    const totalFocusMinutes = pomodoroSessions.reduce((acc, s) => acc + s.duration, 0);
    const totalFocusHours = totalFocusMinutes / 60;

    return NextResponse.json({
      taskCompletionRate,
      habitConsistency,
      savingsRate,
      totalFocusHours,
      summary: {
        tasks: { completed: completedTasks, total: totalTasks },
        habits: { completed: totalHabitLogs, possible: totalPossibleLogs },
        finance: { income, expenses, balance: income - expenses },
        focus: { hours: totalFocusHours },
      }
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}