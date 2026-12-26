import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../taskService";
import type { Task } from "../../types/task";

const sampleTask: Task = {
  id: 1,
  title: "Complete coursework",
  description: "Finish the React coursework project.",
  status: "todo",
  priority: "high",
  dueDate: "2027-01-05",
  category: "University",
};

describe("taskService", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loads tasks from the JSON file", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => [sampleTask],
    } as Response);

    const tasks = await getTasks();

    expect(tasks).toEqual([sampleTask]);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("creates a new task with an ID", async () => {
    localStorage.setItem("taskly_tasks", JSON.stringify([sampleTask]));

    const newTask = await createTask({
      title: "Study React",
      description: "Practise React components and hooks.",
      status: "todo",
      priority: "medium",
      dueDate: "2027-01-06",
      category: "University",
    });

    expect(newTask.id).toBe(2);
    expect(newTask.title).toBe("Study React");
  });

  it("updates an existing task", async () => {
    localStorage.setItem("taskly_tasks", JSON.stringify([sampleTask]));

    const updatedTask = {
      ...sampleTask,
      title: "Updated coursework",
    };

    const result = await updateTask(updatedTask);

    expect(result.title).toBe("Updated coursework");

    const savedTasks = JSON.parse(
      localStorage.getItem("taskly_tasks")!
    );

    expect(savedTasks[0].title).toBe("Updated coursework");
  });

  it("throws an error when updating a task that does not exist", async () => {
    localStorage.setItem("taskly_tasks", JSON.stringify([sampleTask]));

    const missingTask = {
      ...sampleTask,
      id: 99,
    };

    await expect(updateTask(missingTask))
      .rejects.toThrow("Task not found.");
  });

  it("deletes a task", async () => {
    localStorage.setItem("taskly_tasks", JSON.stringify([sampleTask]));

    await deleteTask(1);

    const savedTasks = JSON.parse(
      localStorage.getItem("taskly_tasks")!
    );

    expect(savedTasks).toEqual([]);
  });
});
