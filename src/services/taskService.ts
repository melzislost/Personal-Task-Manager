import type { Task } from "../types/task";

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTasks(): Promise<Task[]> {
  await delay(600);
  const response = await fetch(TASKS_URL);
  if (!response.ok) {
    throw new Error("Could not load tasks. Please try again.");
  }
  const data: Task[] = await response.json();
  return data;
}