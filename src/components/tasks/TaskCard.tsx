import type { Task } from '@/lib/tasks';
type TaskCardProps = {
  task: Task;
};

export default function TaskCard({ task }: TaskCardProps) {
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
    </div>
  );
}