"use client";

import { create } from "zustand";
import { RANKS, Rank } from "@/lib/xp";

interface XPState {
  lastXpGain: number | null;
  isLevelingUp: boolean;
  setXpGain: (amount: number) => void;
  clearXpGain: () => void;
  setLevelingUp: (val: boolean) => void;
}

export const useXPStore = create<XPState>((set) => ({
  lastXpGain: null,
  isLevelingUp: false,
  setXpGain: (amount) => set({ lastXpGain: amount }),
  clearXpGain: () => set({ lastXpGain: null }),
  setLevelingUp: (val) => set({ isLevelingUp: val }),
}));