"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Flame, Plus, Calendar as CalendarIcon } from "lucide-react";
import { useHabits } from "@/hooks/useHabits";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";

export default function HabitTracker() {
  const { habits, isLoading, createHabit, logHabit } = useHabits();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({ title: "", description: "", category: "Health", frequency: "daily" });

  const handleCreateHabit = async () => {
    try {
      await createHabit(newHabit);
      setIsDialogOpen(false);
      setNewHabit({ title: "", description: "", category: "Health", frequency: "daily" });
      toast.success("Habit tracked!");
    } catch (e: any) {
      toast.error(e.message || "Failed to create habit");
    }
  };

  const handleToggleHabit = async (habitId: string) => {
    try {
      await logHabit({ habitId, completed: true });
      toast.success("Great job! Streak updated 🔥");
    } catch (e: any) {
      toast.error(e.message || "Already completed today");
    }
  };

  if (isLoading) return <div className="flex justify-center p-12">Loading habits...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Habit Tracker</h2>
          <p className="text-muted-foreground">Build consistency and master your routine</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> New Habit
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Habit</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Habit Name</Label>
                <Input 
                  value={newHabit.title} 
                  onChange={(e) => setNewHabit({...newHabit, title: e.target.value})}
                  placeholder="e.g. Morning Meditation" 
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input 
                  value={newHabit.description} 
                  onChange={(e) => setNewHabit({...newHabit, description: e.target.value})}
                  placeholder="Why is this important?" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select 
                    value={newHabit.category} 
                    onValueChange={(val) => setNewHabit({...newHabit, category: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Health">Health</SelectItem>
                      <SelectItem value="Learning">Learning</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Social">Social</SelectItem>
                      <SelectItem value="Custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Frequency</Label>
                  <Select 
                    value={newHabit.frequency} 
                    onValueChange={(val) => setNewHabit({...newHabit, frequency: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full" onClick={handleCreateHabit}>Start Habit</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {habits?.map((habit) => (
            <motion.div 
              key={habit.id} 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <Card className="group hover:border-indigo-500 transition-all overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px]">{habit.category}</Badge>
                    <h3 className="font-semibold truncate max-w-[150px]">{habit.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
                    <Flame className="h-4 w-4" />
                    <span>{habit.streak}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs text-muted-foreground line-clamp-2">{habit.description}</p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-1">
                      {/* Simple Heatmap Mockup */}
                      {[...Array(7)].map((_, i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "w-3 h-3 rounded-sm transition-colors",
                            i < (habit.streak % 7) ? "bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-800"
                          )} 
                        />
                      ))}
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="gap-2 h-8 px-3 rounded-full"
                      onClick={() => handleToggleHabit(habit.id)}
                    >
                      <CheckCircle2 className="h-3 w-3" /> Mark Done
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}