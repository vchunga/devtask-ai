import { getProjectById } from "@/lib/projects";
import { notFound } from "next/navigation";
import {getTasksByProjectId} from "@/lib/tasks";

import TaskBoard from "@/components/tasks/TaskBoard";

type TasksPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TasksPage({ 
    params 
}: TasksPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

    if (!project) {
        notFound();
    }
    const tasks = getTasksByProjectId(id);

    return (
      <div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>

        <TaskBoard initialTasks={tasks} />
      </div>
      );
}