"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, GripVertical } from "lucide-react";
import { useTasks } from "@/hooks/useTasks";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea"; // I need to add this component
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // I need to add this component
import { motion, AnimatePresence } from "framer-motion";

const COLUMNS = ["Todo", "In Progress", "Done"];

export default function TaskKanban() {
  const { tasks, isLoading, createTask, updateTask } = useTasks();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "P3" });

  const handleCreateTask = async () => {
    try {
      await createTask(newTask);
      setIsDialogOpen(false);
      setNewTask({ title: "", description: "", priority: "P3" });
      toast.success("Task added!");
    } catch (e) {
      toast.error("Failed to add task");
    }
  };

  if (isLoading) return <div className="flex justify-center p-12">Loading tasks...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Task Board</h2>
          <p className="text-muted-foreground">Organize and track your priorities</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input 
                  value={newTask.title} 
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  placeholder="What needs to be done?" 
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  value={newTask.description} 
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  placeholder="Add more details..." 
                />
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select 
                  value={newTask.priority} 
                  onValueChange={(val) => setNewTask({...newTask, priority: val})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="P1">P1 - Urgent</SelectItem>
                    <SelectItem value="P2">P2 - High</SelectItem>
                    <SelectItem value="P3">P3 - Medium</SelectItem>
                    <SelectItem value="P4">P4 - Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleCreateTask}>Create Task</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COLUMNS.map((col) => (
          <div key={col} className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{col}</h3>
                <Badge variant="secondary">{tasks?.filter(t => t.status === col).length || 0}</Badge>
              </div>
            </div>
            
            <div className="bg-zinc-100 dark:bg-zinc-900/50 p-3 rounded-2xl min-h-[500px] space-y-3">
              <AnimatePresence>
                {tasks?.filter(t => t.status === col).map((task) => (
                  <motion.div 
                    key={task.id} 
                    layoutId={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="cursor-grab active:cursor-grabbing hover:border-indigo-500 transition-all group">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                            <Badge className={cn(
                              "text-[10px] px-1.5 py-0",
                              task.priority === "P1" && "bg-rose-500",
                              task.priority === "P2" && "bg-amber-500",
                              task.priority === "P3" && "bg-indigo-500",
                              task.priority === "P4" && "bg-zinc-500",
                            )}>
                              {task.priority}
                            </Badge>
                            <span className="text-xs text-muted-foreground"># {task.id.slice(-4)}</span>
                          </div>
                          <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-sm font-medium leading-tight">{task.title}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex -space-x-2">
                            <div className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-white dark:border-zinc-900" />
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <GripVertical className="h-3 w-3" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}