"use client";
import {useState} from "react";
import type {Task} from "@/lib/tasks";
import TaskCard from "@/components/tasks/TaskCard";

type TaskBoardProps = {
  initialTasks: Task[];
};

export default function TaskBoard({
    initialTasks,
}: TaskBoardProps) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const todoTasks = tasks.filter(
        (task) => task.status === "todo"
    );
    const inProgressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    );
    const doneTasks = tasks.filter(
        (task) => task.status === "done"
    );

    function updateTaskStatus(
    taskId: string,
    newStatus: Task["status"]
    ) {
    setTasks((currentTasks) =>
        currentTasks.map((task) =>
        task.id === taskId
            ? { ...task, status: newStatus }
            : task
        )
    );
    }

  return (
  <div>
    <h2 className="mb-4 text-xl font-semibold">
      Task Board
    </h2>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

      {/* To Do */}
      <div className="rounded-lg bg-gray-100 p-4 space-y-3">
        <h3 className="font-semibold text-gray-900">
          To Do
        </h3>

        {todoTasks.length > 0 ? (
          todoTasks.map((task) => (
            <TaskCard key={task.id} task={task}  onStatusChange={updateTaskStatus}/>
          ))
        ) : (
          <p className="rounded-md border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
            No tasks yet.
          </p>
        )}
      </div>

      {/* In Progress */}
      <div className="rounded-lg bg-gray-100 p-4 space-y-3">
        <h3 className="font-semibold text-gray-900">
          In Progress
        </h3>

        {inProgressTasks.length > 0 ? (
          inProgressTasks.map((task) => (
            <TaskCard key={task.id} task={task}  onStatusChange={updateTaskStatus}/>
          ))
        ) : (
          <p className="rounded-md border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
            No tasks yet.
          </p>
        )}
      </div>

      {/* Done */}
      <div className="rounded-lg bg-gray-100 p-4 space-y-3">
        <h3 className="font-semibold text-gray-900">
          Done
        </h3>

        {doneTasks.length > 0 ? (
          doneTasks.map((task) => (
            <TaskCard key={task.id} task={task}  onStatusChange={updateTaskStatus}/>
          ))
        ) : (
          <p className="rounded-md border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
            No tasks yet.
          </p>
        )}
      </div>

    </div>
  </div>
);
}
