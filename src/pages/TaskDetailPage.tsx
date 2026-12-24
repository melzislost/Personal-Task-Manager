import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Task } from "../types/task";
import { getTasks, deleteTask } from "../services/taskService";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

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

  async function handleDelete() {
    if (!task) return;

    try {
      await deleteTask(task.id);
      navigate("/tasks", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not delete task."
      );
      setShowConfirm(false);
    }
  }

  if (loading) {
    return <LoadingSpinner message="Loading task details..." />;
  }

  if (!task) {
    if (error === "Task not found.") {
      return (
        <section>
          <h1>Task Not Found</h1>
          <EmptyState message="This task does not exist or may have been deleted." />
          <Link to="/tasks">Back to Tasks</Link>
        </section>
      );
    }

    return (
      <section>
        <h1>Unable to Load Task</h1>
        <ErrorMessage message={error || "Could not load task."} />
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

      {error && <ErrorMessage message={error} />}

      <Link to={`/tasks/${task.id}/edit`}>
        Edit Task
      </Link>

      <button
        type="button"
        onClick={() => setShowConfirm(true)}
      >
        Delete Task
      </button>

      <Link to="/tasks">Back to Tasks</Link>

      {showConfirm && (
        <ConfirmDialog
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </section>
  );
}
