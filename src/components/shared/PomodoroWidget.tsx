"use client";
import { cn } from "@/lib/utils";


import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, RotateCcw, Coffee, Brain, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useXPStore } from "@/stores/xpStore";

type TimerMode = "focus" | "short_break" | "long_break";

export default function PomodoroWidget() {
  const { toast } = useToast();
  const { setXpGain } = useXPStore();
  const [mode, setMode] = useState<TimerMode>("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const MODES = {
    focus: { label: "Focus", time: 25 * 60, color: "bg-indigo-600", icon: Brain },
    short_break: { label: "Short Break", time: 5 * 60, color: "bg-emerald-600", icon: Coffee },
    long_break: { label: "Long Break", time: 15 * 60, color: "bg-amber-600", icon: Zap },
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSessionComplete();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleSessionComplete = async () => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (mode === "focus") {
      toast.success("Focus session complete! Time for a break. 🚀");
      
      try {
        // Log session to API
        await fetch("/api/pomodoro", {
          method: "POST",
          body: JSON.stringify({ duration: 25, type: "focus" }),
          headers: { "Content-Type": "application/json" },
        });

        // Reward XP
        setXpGain(15);
      } catch (e) {
        console.error("Failed to log pomodoro session");
      }
    } else {
      toast.success("Break over! Back to focus. 🧠");
    }
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].time);
  };

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODES[newMode].time);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const Icon = MODES[mode].icon;

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-6 right-6 z-50 w-80"
    >
      <Card className="border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md">
        <CardContent className="p-0">
          <div className={cn("p-4 text-white transition-colors duration-500", MODES[mode].color)}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm font-medium opacity-90">
                <Icon className="h-4 w-4" />
                <span>{MODES[mode].label}</span>
              </div>
              <Badge variant="outline" className="bg-white/20 border-white/30 text-white text-[10px]">
                Pomo Session
              </Badge>
            </div>
            <div className="text-center py-4">
              <span className="text-5xl font-black tracking-tighter">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex justify-center gap-2">
              {(Object.keys(MODES) as TimerMode[]).map((m) => (
                <Button 
                  key={m}
                  variant={mode === m ? "default" : "ghost"} 
                  size="sm"
                  className="text-xs h-7 px-3"
                  onClick={() => switchMode(m)}
                >
                  {MODES[m].label}
                </Button>
              ))}
            </div>

            <div className="flex justify-center items-center gap-4">
              <Button variant="ghost" size="icon" onClick={resetTimer}>
                <RotateCcw className="h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                className={cn(
                  "h-14 w-14 rounded-full shadow-lg transition-all active:scale-95",
                  isActive ? "bg-rose-500 hover:bg-rose-600" : "bg-indigo-600 hover:bg-indigo-700"
                )}
                onClick={toggleTimer}
              >
                {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 fill-current" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={resetTimer}>
                <RotateCcw className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}