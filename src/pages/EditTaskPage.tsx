
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Task, TaskPriority, TaskStatus } from "../types/task";
import { getTasks, updateTask } from "../services/taskService";

export default function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [dueDate, setDueDate] = useState("");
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
          setTitle(selectedTask.title);
          setDescription(selectedTask.description);
          setCategory(selectedTask.category);
          setPriority(selectedTask.priority);
          setStatus(selectedTask.status);
          setDueDate(selectedTask.dueDate);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error ? err.message : "Could not load task."
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadTask();

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!task) return;

    if (title.trim().length < 3) {
      setError("Title must contain at least 3 characters.");
      return;
    }

    if (description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    if (!category.trim()) {
      setError("Please enter a category.");
      return;
    }

    if (!dueDate) {
      setError("Please select a due date.");
      return;
    }

    try {
      await updateTask({
        id: task.id,
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        priority,
        status,
        dueDate,
      });

      navigate("/tasks");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update task."
      );
    }
  }

  if (loading) return <p>Loading task...</p>;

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
    <section className="task-form-page">
      <h1>Edit Task</h1>
      <p>Update the details of your task.</p>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as TaskStatus)
            }
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit">Save Changes</button>

        <button type="button" onClick={() => navigate("/tasks")}>
          Cancel
        </button>
      </form>
    </section>
  );
}
