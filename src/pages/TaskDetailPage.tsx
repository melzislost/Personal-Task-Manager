
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Task } from "../types/task";
import { getTasks, deleteTask } from "../services/taskService";

export default function TaskDetailPage() {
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
            err instanceof Error ? err.message : "Could not load task."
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

  async function handleDelete() {
    if (!task) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(task.id);
      navigate("/tasks", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete task."
      );
    }
  }

  if (loading) {
    return <p>Loading task details...</p>;
  }

  if (!task) {
    return (
      <section>
        <h1>Task Not Found</h1>
        <p role="alert">{error}</p>
        <Link to="/tasks">Back to Tasks</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{task.title}</h1>

      <p>{task.description}</p>
      <p>Category: {task.category}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
      <p>Due Date: {task.dueDate}</p>

      {error && <p role="alert">{error}</p>}

      <Link to={`/tasks/${task.id}/edit`}>
        Edit Task
      </Link>

      <button type="button" onClick={handleDelete}>
        Delete Task
      </button>

      <Link to="/tasks">Back to Tasks</Link>
    </section>
  );
}
