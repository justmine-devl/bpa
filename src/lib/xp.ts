export type Rank = {
  name: string;
  minXp: number;
  badgeColor: string;
  icon: string;
};

export const RANKS: Rank[] = [
  { name: "Rookie", minXp: 0, badgeColor: "bg-zinc-400", icon: "🔘" },
  { name: "Explorer", minXp: 500, badgeColor: "bg-emerald-500", icon: "🌱" },
  { name: "Achiever", minXp: 1500, badgeColor: "bg-blue-500", icon: "🏆" },
  { name: "Warrior", minXp: 3500, badgeColor: "bg-purple-500", icon: "⚔️" },
  { name: "Champion", minXp: 7000, badgeColor: "bg-amber-500", icon: "🥇" },
  { name: "Legend", minXp: 12000, badgeColor: "bg-rose-500", icon: "🔥" },
  { name: "Myth", minXp: 20000, badgeColor: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500", icon: "✨" },
];

export function getRankFromXp(xp: number): Rank {
  return [...RANKS].reverse().find(rank => xp >= rank.minXp) || RANKS[0];
}

export const XP_VALUES = {
  TASK_COMPLETE: {
    P1: 30,
    P2: 20,
    P3: 10,
    P4: 5,
  },
  HABIT_COMPLETE: 5,
  FINANCE_LOG: 3,
  NOTE_CREATE: 8,
  POMODORO_COMPLETE: 15,
  CRM_INTERACTION: 5,
  DAILY_HABIT_BONUS: 50,
};
