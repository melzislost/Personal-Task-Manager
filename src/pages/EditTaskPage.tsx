import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Task } from "../types/task";
import TaskForm from "../components/TaskForm";
import { getTasks, updateTask } from "../services/taskService";

export default function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadTask() {
      try {
        const tasks = await getTasks();

        const selectedTask = tasks.find(
          (item) => item.id === Number(id)
        );

        if (!selectedTask) {
          throw new Error("Task not found.");
        }

        if (!ignore) {
          setTask(selectedTask);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load task."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadTask();

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleUpdateTask(values: Omit<Task, "id">) {
    if (!task) return;

    await updateTask({
      id: task.id,
      ...values,
    });

    navigate("/tasks", {
      state: {
        feedbackMessage: "Task updated successfully.",
      },
    });
  }

  if (loading) {
    return <p>Loading task...</p>;
  }

  if (!task) {
    return (
      <section>
        <h1>Unable to Edit Task</h1>
        <p role="alert">{error || "Task not found."}</p>
        <button onClick={() => navigate("/tasks")}>
          Back to Tasks
        </button>
      </section>
    );
  }

  return (
    <TaskForm
      initialValues={{
        title: task.title,
        description: task.description,
        category: task.category,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
      }}
      pageTitle="Edit Task"
      pageDescription="Update the details of your task."
      submitLabel="Save Changes"
      onSubmit={handleUpdateTask}
      onCancel={() => navigate("/tasks")}
    />
  );
}
