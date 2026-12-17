
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Task } from "../types/task";
import { getTasks } from "../services/taskService";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import TaskCard from "../components/TaskCard";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    getTasks()
      .then((data) => {
        if (!ignore) setTasks(data);
      })
      .catch((err) => {
        if (!ignore) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function handleRetry() {
    setLoading(true);
    setError(null);
    setAttempt((current) => current + 1);
  }

  return (
    <section>
      <h1>My Tasks</h1>

      <Link to="/tasks/new">
        + Create New Task
      </Link>

      {loading ? (
        <LoadingSpinner message="Loading tasks..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={handleRetry} />
      ) : tasks.length === 0 ? (
        <EmptyState message="No tasks found." />
      ) : (
        tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))
      )}
    </section>
  );
}
