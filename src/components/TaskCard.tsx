import { Link } from "react-router-dom";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (task: Task) => void;
  onMarkAsDone?: (task: Task) => void;
  isUpdating?: boolean;
}

export default function TaskCard({
  task,
  onDelete,
  onMarkAsDone,
  isUpdating = false,
}: TaskCardProps) {
  function formatDate(date: string) {
    const [year, month, day] = date.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  const isOverdue =
    task.status !== "done" && task.dueDate < getTodayDate();

  const isDueToday =
    task.status !== "done" && task.dueDate === getTodayDate();

  return (
    <article className="task-card">
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>

      <p>{task.description}</p>

      <div className="task-badges">
        <span className={`status-badge status-${task.status}`}>
          {task.status.replace("-", " ")}
        </span>

        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority} priority
        </span>

        {isOverdue && (
          <span className="due-date-badge overdue-badge">
            Overdue
          </span>
        )}

        {isDueToday && (
          <span className="due-date-badge due-today-badge">
            Due today
          </span>
        )}
      </div>

      <p>Due: {formatDate(task.dueDate)}</p>

      <p>Category: {task.category}</p>

      <div className="task-actions">
        {task.status !== "done" && onMarkAsDone && (
          <button
            type="button"
            className="mark-done-button"
            onClick={() => onMarkAsDone(task)}
            disabled={isUpdating}
            aria-label={`Mark ${task.title} as done`}
          >
            {isUpdating ? "Updating..." : "Mark as done"}
          </button>
        )}

        <Link to={`/tasks/${task.id}/edit`} className="edit-button">
          Edit Task
        </Link>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task)}
        >
          Delete Task
        </button>
      </div>
    </article>
  );
}

