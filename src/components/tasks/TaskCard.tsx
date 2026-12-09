import type { Task } from '@/lib/tasks';
type TaskCardProps = {
  task: Task;
  onStatusChange: (
    taskId: string,
    newStatus: Task["status"]
  ) => void;
};

export default function TaskCard({ task, onStatusChange }: TaskCardProps) {
  return (
    <div className="rounded-lg border bg-white p-3 shadow-sm">
      <h4 className="font-semibold text-gray-900">
        {task.title}
      </h4>

      <p className="mt-2 text-sm text-gray-600">
        {task.description}
      </p>

      <div className="mt-3">
        <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
          {task.priority}
        </span>
      </div>
      <div className="mt-3">
        <label
          htmlFor={`status-${task.id}`}
          className="block text-sm font-medium text-gray-700"
        >
          Status
        </label>
        <select
          id={`status-${task.id}`}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as Task["status"])}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
}