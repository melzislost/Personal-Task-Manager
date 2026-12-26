
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TaskForm from "../TaskForm";

describe("TaskForm", () => {
  it("displays the form heading and fields", () => {
    render(
      <TaskForm
        pageTitle="Create Task"
        pageDescription="Add a new task."
        submitLabel="Create Task"
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByRole("heading", { name: "Create Task" }))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Task Title")).toBeInTheDocument();
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
    expect(screen.getByLabelText("Category")).toBeInTheDocument();
    expect(screen.getByLabelText("Priority")).toBeInTheDocument();
    expect(screen.getByLabelText("Status")).toBeInTheDocument();
    expect(screen.getByLabelText("Due Date")).toBeInTheDocument();
  });

  it("disables submission when required fields are empty", () => {
    render(
      <TaskForm
        pageTitle="Create Task"
        pageDescription="Add a new task."
        submitLabel="Create Task"
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Create Task" })
    ).toBeDisabled();
  });

  it("displays validation errors for invalid fields", () => {
    render(
      <TaskForm
        pageTitle="Create Task"
        pageDescription="Add a new task."
        submitLabel="Create Task"
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    fireEvent.blur(screen.getByLabelText("Task Title"));
    fireEvent.blur(screen.getByLabelText("Description"));
    fireEvent.blur(screen.getByLabelText("Category"));
    fireEvent.blur(screen.getByLabelText("Due Date"));

    expect(screen.getByText("Title must contain at least 3 characters."))
      .toBeInTheDocument();

    expect(screen.getByText("Description must contain at least 10 characters."))
      .toBeInTheDocument();

    expect(screen.getByText("Please enter a category."))
      .toBeInTheDocument();

    expect(screen.getByText("Please select a due date."))
      .toBeInTheDocument();
  });

  it("submits valid task information", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <TaskForm
        pageTitle="Create Task"
        pageDescription="Add a new task."
        submitLabel="Create Task"
        onSubmit={onSubmit}
        onCancel={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText("Task Title"), {
      target: { value: "Complete coursework" },
    });

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Finish the React coursework project." },
    });

    fireEvent.change(screen.getByLabelText("Category"), {
      target: { value: "University" },
    });

    fireEvent.change(screen.getByLabelText("Due Date"), {
      target: { value: "2027-01-05" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Create Task" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: "Complete coursework",
        description: "Finish the React coursework project.",
        category: "University",
        priority: "medium",
        status: "todo",
        dueDate: "2027-01-05",
      });
    });
  });
});
