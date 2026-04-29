import AppLayout from "@/components/layout/AppLayout";
import TaskKanban from "@/components/modules/TaskKanban";

export default function TasksPage() {
  return (
    <AppLayout>
      <TaskKanban />
    </AppLayout>
  );
}