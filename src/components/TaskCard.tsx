
import { Link } from "react-router-dom";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (task: Task) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  function formatDate(date: string) {
    const [year, month, day] = date.split("-").map(Number);

    const formattedDate = new Date(year, month - 1, day);

    return formattedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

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
      </div>

      <p>Due: {formatDate(task.dueDate)}</p>

      <p>Category: {task.category}</p>

      <div className="task-actions">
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
