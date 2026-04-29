import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useHabits = () => {
  const queryClient = useQueryClient();

  const habitsQuery = useQuery({
    queryKey: ["habits"],
    queryFn: async () => {
      const res = await fetch("/api/habits");
      if (!res.ok) throw new Error("Failed to fetch habits");
      return res.json();
    },
  });

  const createHabitMutation = useMutation({
    mutationFn: async (newHabit: any) => {
      const res = await fetch("/api/habits", {
        method: "POST",
        body: JSON.stringify(newHabit),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to create habit");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
      toast.success("Habit created!");
    },
  });

  const logHabitMutation = useMutation({
    mutationFn: async ({ habitId, completed }: { habitId: string; completed: boolean }) => {
      const res = await fetch("/api/habit-logs", {
        method: "POST",
        body: JSON.stringify({ habitId, completed }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to log habit");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  return {
    habits: habitsQuery.data,
    isLoading: habitsQuery.isLoading,
    createHabit: createHabitMutation.mutateAsync,
    logHabit: logHabitMutation.mutateAsync,
  };
};