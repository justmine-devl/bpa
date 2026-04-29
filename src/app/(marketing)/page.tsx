import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, LayoutDashboard, Target, Wallet, BookOpen, Calendar, Timer, Users, BarChart3 } from "lucide-react";
import Link from "next/link";

const Feature = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-indigo-500 transition-all group">
    <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-500/10 blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-medium mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Now in Private Beta
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
            Master Your Life <br />
            <span className="text-indigo-600 dark:text-indigo-500">One Pixel at a Time.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            LifeOS is a high-performance life management system. Track habits, manage finances, 
            organize knowledge, and optimize your productivity in one breathtaking interface.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold group">
                Get Started Free
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="ghost" className="rounded-full px-8 h-12 text-base font-semibold">
                Sign In
              </Button>
            </Link>
          </div>
          
          <div className="mt-20 relative max-w-5xl mx-auto">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 shadow-2xl">
              <div className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 aspect-video flex items-center justify-center text-muted-foreground">
                <LayoutDashboard className="w-12 h-12 opacity-20" />
                <span className="ml-4 opacity-50 italic">Dashboard Preview Mockup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need in one place</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stop juggling ten different apps. LifeOS unifies your entire digital life into a 
              single, cohesive ecosystem designed for peak performance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Feature 
              icon={Target} 
              title="Task Management" 
              description="Kanban boards, priorities, and smart filters to keep your focus where it matters most." 
            />
            <Feature 
              icon={CheckCircle2} 
              title="Habit Tracking" 
              description="Visual heatmaps and streak systems to build lasting habits and maintain consistency." 
            />
            <Feature 
              icon={Wallet} 
              title="Finance Manager" 
              description="AI-powered transaction parsing and budget planning to master your money." 
            />
            <Feature 
              icon={BookOpen} 
              title="Knowledge Base" 
              description="A rich-text vault for your ideas, notes, and long-term knowledge organization." 
            />
            <Feature 
              icon={Calendar} 
              title="Smart Scheduler" 
              description="Intuitive calendar views and reminders to ensure you never miss a beat." 
            />
            <Feature 
              icon={Timer} 
              title="Pomodoro Focus" 
              description="Built-in focus timers and ambient sounds to reach deep work state faster." 
            />
            <Feature 
              icon={Users} 
              title="Personal CRM" 
              description="Keep your relationships warm with interaction logs and birthday reminders." 
            />
            <Feature 
              icon={BarChart3} 
              title="AI Insights" 
              description="Cross-module data analysis to surface hidden patterns in your life and productivity." 
            />
            <Feature 
              icon={CheckCircle2} 
              title="Gamified Growth" 
              description="Earn XP and level up your rank as you complete tasks and hit your habits." 
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} LifeOS. Built for the high-achievers.
        </p>
      </footer>
    </div>
  );
}