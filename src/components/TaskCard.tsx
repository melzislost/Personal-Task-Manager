
import { Link } from "react-router-dom";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>

      <p>{task.description}</p>

      <p>
        Status: {task.status} | Priority: {task.priority} | Due: {task.dueDate}
      </p>

      <p>Category: {task.category}</p>

      <Link to={`/tasks/${task.id}/edit`}>
        Edit Task
      </Link>
    </article>
  );
}

