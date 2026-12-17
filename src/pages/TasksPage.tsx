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

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  useEffect(() => {
    let ignore = false;

    getTasks()
      .then((data) => {
        if (!ignore) {
          setTasks(data);
        }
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
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  function handleRetry() {
    setLoading(true);
    setError(null);
    setAttempt((current) => current + 1);
  }

  function handleClearFilters() {
    setSearchTerm("");
    setStatusFilter("all");
    setPriorityFilter("all");
  }

  return (
    <section className="dashboard">
      <div className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow">YOUR OVERVIEW</p>
          <h1>My Tasks</h1>
          <p>Stay organised and make every day productive.</p>
        </div>

        <Link className="create-task-button" to="/tasks/new">
          Create New Task
        </Link>
      </div>

      {!loading && !error && (
        <div className="summary-grid">
          <div className="summary-card">
            <span className="summary-icon lavender">▦</span>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
          </div>

          <div className="summary-card">
            <span className="summary-icon peach">◷</span>
            <p>To Do</p>
            <h2>{todoTasks}</h2>
          </div>

          <div className="summary-card">
            <span className="summary-icon blue">↗</span>
            <p>In Progress</p>
            <h2>{inProgressTasks}</h2>
          </div>

          <div className="summary-card">
            <span className="summary-icon sage">✓</span>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
          </div>
        </div>
      )}

      <div className="task-filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Search tasks"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>

        <button type="button" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </div>

      <div className="task-list-heading">
        <h2>All Tasks</h2>
        <span>{filteredTasks.length} tasks</span>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading tasks..." />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={handleRetry}
        />
      ) : tasks.length === 0 ? (
        <EmptyState message="No tasks found." />
      ) : filteredTasks.length === 0 ? (
        <EmptyState message="No matching tasks found." />
      ) : (
        filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))
      )}
    </section>
  );
}
