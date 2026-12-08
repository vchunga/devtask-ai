export type TaskStatus = "todo" | "in-progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
};

export const sampleTasks: Task[] = [
  {
    id: "task-001",
    projectId: "devtask-ai",
    title: "Design the task board",
    description: "Create a Kanban board with three status columns.",
    status: "todo",
    priority: "high",
    createdAt: "2026-11-21T10:00:00.000Z",
  },
  {
    id: "task-002",
    projectId: "devtask-ai",
    title: "Build project dashboard",
    description: "Implement the dashboard layout and project navigation.",
    status: "in-progress",
    priority: "medium",
    createdAt: "2026-11-21T11:00:00.000Z",
  },
  {
    id: "task-003",
    projectId: "devtask-ai",
    title: "Set up project routing",
    description: "Implement dynamic project detail pages.",
    status: "done",
    priority: "low",
    createdAt: "2026-11-21T12:00:00.000Z",
  },
];

export function getTasksByProjectId(projectId: string): Task[] {
  return sampleTasks.filter((task) => task.projectId === projectId);
}

export function getTaskTitles(projectId: string): string[] {
  return  getTasksByProjectId(projectId).map((task) => task.title);
}

