import { useState, type FormEvent } from "react";
import type { Task, TaskPriority, TaskStatus } from "../types/task";
import FormField from "./FormField";

type TaskFormValues = Omit<Task, "id">;

interface TaskFormProps {
  initialValues?: TaskFormValues;
  pageTitle: string;
  pageDescription: string;
  submitLabel: string;
  minDueDate?: string;
  onSubmit: (values: TaskFormValues) => Promise<void>;
  onCancel: () => void;
}

export default function TaskForm({
  initialValues,
  pageTitle,
  pageDescription,
  submitLabel,
  minDueDate,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [category, setCategory] = useState(
    initialValues?.category ?? ""
  );
  const [priority, setPriority] = useState<TaskPriority>(
    initialValues?.priority ?? "medium"
  );
  const [status, setStatus] = useState<TaskStatus>(
    initialValues?.status ?? "todo"
  );
  const [dueDate, setDueDate] = useState(
    initialValues?.dueDate ?? ""
  );

  const [touched, setTouched] = useState({
    title: false,
    description: false,
    category: false,
    dueDate: false,
  });

  const [error, setError] = useState("");

  const errors = {
    title: title.trim().length < 3
      ? "Title must contain at least 3 characters."
      : "",

    description: description.trim().length < 10
      ? "Description must contain at least 10 characters."
      : "",

    category: !category.trim()
      ? "Please enter a category."
      : "",

    dueDate: !dueDate
      ? "Please select a due date."
      : minDueDate && dueDate < minDueDate
        ? "Please select today or a future due date."
        : "",
  };

  const isFormValid = Object.values(errors).every(
    (message) => message === ""
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    setTouched({
      title: true,
      description: true,
      category: true,
      dueDate: true,
    });

    if (!isFormValid) return;

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        priority,
        status,
        dueDate,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section className="task-form-page">
      <h1>{pageTitle}</h1>
      <p>{pageDescription}</p>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Task Title"
          htmlFor="title"
          error={touched.title ? errors.title : ""}
        >
          <input
            id="title"
            type="text"
            value={title}
            maxLength={80}
            placeholder="Enter task title"
            onChange={(event) => setTitle(event.target.value)}
            onBlur={() =>
              setTouched((previous) => ({
                ...previous,
                title: true,
              }))
            }
            aria-invalid={touched.title && Boolean(errors.title)}
            aria-describedby={touched.title && errors.title ? "title-error" : undefined}
          />
        </FormField>

        <FormField
          label="Description"
          htmlFor="description"
          error={touched.description ? errors.description : ""}
        >
          <textarea
            id="description"
            value={description}
            placeholder="Describe your task"
            onChange={(event) => setDescription(event.target.value)}
            onBlur={() =>
              setTouched((previous) => ({
                ...previous,
                description: true,
              }))
            }
            aria-invalid={
              touched.description && Boolean(errors.description)
            }
            aria-describedby={
              touched.description && errors.description
                ? "description-error"
                : undefined
            }
          />
        </FormField>

        <FormField
          label="Category"
          htmlFor="category"
          error={touched.category ? errors.category : ""}
        >
          <input
            id="category"
            type="text"
            value={category}
            placeholder="e.g. University, Personal, Work"
            onChange={(event) => setCategory(event.target.value)}
            onBlur={() =>
              setTouched((previous) => ({
                ...previous,
                category: true,
              }))
            }
            aria-invalid={
              touched.category && Boolean(errors.category)
            }
            aria-describedby={
              touched.category && errors.category
                ? "category-error"
                : undefined
            }
          />
        </FormField>

        <FormField label="Priority" htmlFor="priority">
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
        </FormField>

        <FormField label="Status" htmlFor="status">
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
        </FormField>

        <FormField
          label="Due Date"
          htmlFor="dueDate"
          error={touched.dueDate ? errors.dueDate : ""}
        >
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            min={minDueDate}
            onChange={(event) => setDueDate(event.target.value)}
            onBlur={() =>
              setTouched((previous) => ({
                ...previous,
                dueDate: true,
              }))
            }
            aria-invalid={
              touched.dueDate && Boolean(errors.dueDate)
            }
            aria-describedby={
              touched.dueDate && errors.dueDate
                ? "dueDate-error"
                : undefined
            }
          />
        </FormField>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={!isFormValid}>
          {submitLabel}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </section>
  );
}
