import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { createTask } from "../services/taskService";

export default function NewTaskPage() {
  const navigate = useNavigate();

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  async function handleCreateTask(
    values: Parameters<typeof createTask>[0]
  ) {
    await createTask(values);

    navigate("/tasks", {
      state: {
        feedbackMessage: "Task created successfully.",
      },
    });
  }

  return (
    <TaskForm
      pageTitle="Create New Task"
      pageDescription="Add a new task to your personal task manager."
      submitLabel="Create Task"
      minDueDate={todayString}
      onSubmit={handleCreateTask}
      onCancel={() => navigate("/tasks")}
    />
  );
}
