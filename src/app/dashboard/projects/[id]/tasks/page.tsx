import { getProjectById } from "@/lib/projects";
import { notFound } from "next/navigation";
import {getTasksByProjectId} from "@/lib/tasks";
import TaskCard from "@/components/tasks/TaskCard";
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
    const todoTasks = tasks.filter(
      (task) => task.status === "todo"   
    )
    const inProgressTasks = tasks.filter(
      (task) => task.status === "in-progress"   
    )
    const doneTasks = tasks.filter(
      (task) => task.status === "done"   
    )

    return (
      <div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>

        <h2 className="mb-4 text-xl font-semibold">Task Board</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* To Do column */}
          <div className="rounded-lg bg-gray-100 p-4">
            <h3 className="mb-3 font-semibold text-gray-900">
              To Do
            </h3>
            {todoTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

          {/* In Progress column */}
          <div className="rounded-lg bg-gray-100 p-4">
            <h3 className="mb-3 font-semibold text-gray-900">
              In Progress
            </h3>
            {inProgressTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

          {/* Done column */}
          <div className="rounded-lg bg-gray-100 p-4">
            <h3 className="mb-3 font-semibold text-gray-900">
              Done
            </h3>
            {doneTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

        </div>
      </div>
);
}