import type { Task } from "../types/task";

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const STORAGE_KEY = "taskly_tasks";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getSavedTasks(): Task[] | null {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return null;

  try {
    return JSON.parse(saved) as Task[];
  } catch {
    return null;
  }
}

// READ
export async function getTasks(): Promise<Task[]> {
  const savedTasks = getSavedTasks();

  if (savedTasks !== null) {
    return savedTasks;
  }

  await delay(600);

  const response = await fetch(TASKS_URL);

  if (!response.ok) {
    throw new Error("Could not load tasks. Please try again.");
  }

  const data: Task[] = await response.json();

  saveTasks(data);

  return data;
}

// CREATE
export async function createTask(
  taskData: Omit<Task, "id">
): Promise<Task> {
  const tasks = await getTasks();

  const newTask: Task = {
    ...taskData,
    id: tasks.length > 0
      ? Math.max(...tasks.map((task) => task.id)) + 1
      : 1,
  };

  saveTasks([...tasks, newTask]);

  return newTask;
}

// UPDATE
export async function updateTask(updatedTask: Task): Promise<Task> {
  const tasks = await getTasks();

  const taskExists = tasks.some(
    (task) => task.id === updatedTask.id
  );

  if (!taskExists) {
    throw new Error("Task not found.");
  }

  const updatedTasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );

  saveTasks(updatedTasks);

  return updatedTask;
}

// DELETE
export async function deleteTask(id: number): Promise<void> {
  const tasks = await getTasks();

  const updatedTasks = tasks.filter((task) => task.id !== id);

  saveTasks(updatedTasks);
}
