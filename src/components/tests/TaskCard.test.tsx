
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import TaskCard from "../TaskCard";
import type { Task } from "../../types/task";

const sampleTask: Task = {
  id: 1,
  title: "Complete coursework",
  description: "Finish the React coursework project.",
  status: "todo",
  priority: "high",
  dueDate: "2026-12-30",
  category: "University",
};

describe("TaskCard", () => {
  it("displays the task title and description", () => {
    render(
      <MemoryRouter>
        <TaskCard task={sampleTask} onDelete={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByText("Complete coursework")).toBeInTheDocument();
    expect(
      screen.getByText("Finish the React coursework project.")
    ).toBeInTheDocument();
  });

  it("displays the correct Edit Task link", () => {
    render(
      <MemoryRouter>
        <TaskCard task={sampleTask} onDelete={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Edit Task" }))
      .toHaveAttribute("href", "/tasks/1/edit");
  });

  it("calls onDelete when Delete Task is clicked", () => {
    const onDelete = vi.fn();

    render(
      <MemoryRouter>
        <TaskCard task={sampleTask} onDelete={onDelete} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: "Delete Task" }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(sampleTask);
  });
});
