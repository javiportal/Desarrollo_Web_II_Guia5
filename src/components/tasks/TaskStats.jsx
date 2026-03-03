import { isOverdue } from '../../utils/dataHelpers';

export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;
  const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.completed)).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: 'Total', value: total, color: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' },
    { label: 'Completadas', value: completed, color: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' },
    { label: 'Pendientes', value: pending, color: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' },
    { label: 'Vencidas', value: overdue, color: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200' },
  ];

  return (
    <div className="mb-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-xl p-4 text-center ${stat.color} transition-colors duration-300`}>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm font-medium mt-1">{stat.label}</p>
          </div>
        ))}

        <div className="rounded-xl p-4 text-center bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 transition-colors duration-300">
          <p className="text-3xl font-bold">{percentage}%</p>
          <p className="text-sm font-medium mt-1">Completitud</p>
          <div className="mt-2 w-full bg-purple-200 dark:bg-purple-800 rounded-full h-2">
            <div
              className="bg-purple-600 dark:bg-purple-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
