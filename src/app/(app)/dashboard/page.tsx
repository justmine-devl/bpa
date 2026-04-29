import AppLayout from "@/components/layout/AppLayout";

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl">
            <h2 className="text-3xl font-bold mb-2">Good morning, John! 👋</h2>
            <p className="text-indigo-100 opacity-90">You have 5 tasks and 2 habits to complete today. Let's make it count!</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-semibold mb-4">Daily Focus</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                  <div className="w-2 h-2 rounded-full bg-rose-500" />
                  <span className="text-sm font-medium">Finish LifeOS Auth System</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-sm font-medium">Review Prisma Schema</span>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-semibold mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-center">
                  <p className="text-xs font-medium">Streak</p>
                  <p className="text-xl font-bold">12 Days</p>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-center">
                  <p className="text-xs font-medium">XP</p>
                  <p className="text-xl font-bold">1,240</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="font-semibold mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-center w-12">
                  <span className="block">APR</span>
                  <span className="text-lg">29</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Team Sync</p>
                  <p className="text-xs text-muted-foreground">10:00 AM - 11:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}