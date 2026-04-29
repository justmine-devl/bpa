"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useXPStore } from "@/stores/xpStore";
import { toast } from "sonner";
import confetti from "canvas-confetti";

export default function XPNotification() {
  const { lastXpGain, clearXpGain, isLevelingUp, setLevelingUp } = useXPStore();

  useEffect(() => {
    if (lastXpGain !== null) {
      toast.success(`+${lastXpGain} XP earned!`, {
        icon: <span>🔥</span>,
      });
      const timer = setTimeout(clearXpGain, 3000);
      return () => clearTimeout(timer);
    }
  }, [lastXpGain, clearXpGain]);

  useEffect(() => {
    if (isLevelingUp) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#4f46e5", "#8b5cf6", "#ec4899"],
      });
      
      toast.success("LEVEL UP! 🚀", {
        duration: 5000,
        description: "You've reached a new rank! Your consistency is paying off.",
      });
      
      const timer = setTimeout(() => setLevelingUp(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isLevelingUp, setLevelingUp]);

  return (
    <AnimatePresence>
      {lastXpGain && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 1.5 }}
          className="fixed bottom-20 right-6 z-50 pointer-events-none"
        >
          <div className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg font-bold flex items-center gap-2">
            <span>+{lastXpGain} XP</span>
            <span className="text-xs opacity-80">earned!</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}