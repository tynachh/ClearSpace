import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Task, InsertTask, Wellness } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function usePlanner() {
  const { toast } = useToast();

  const tasks = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const wellness = useQuery<Wellness>({
    queryKey: ["/api/wellness/today"],
  });

  const addTask = useMutation({
    mutationFn: async (data: InsertTask) => {
      const response = await apiRequest("POST", "/api/tasks", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task added! ✅",
        description: "New task has been added to your list.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to add task",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const toggleTask = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}`, { completed });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
    onError: () => {
      toast({
        title: "Failed to update task",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  return {
    tasks,
    wellness,
    addTask,
    toggleTask,
  };
}
