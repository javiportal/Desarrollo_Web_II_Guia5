import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateTask, deleteTask } from '../../services/taskService';
import { CATEGORIES } from '../../utils/constants';
import { getDueDateLabel, isOverdue } from '../../utils/dataHelpers';

export default function TaskCard({ task }) {
  const category = CATEGORIES.find((c) => c.id === task.category);
  const overdue = isOverdue(task.dueDate, task.completed);
  const dueDateLabel = getDueDateLabel(task.dueDate);

  const handleToggleComplete = async (e) => {
    e.preventDefault();
    const result = await updateTask(task.id, { completed: !task.completed });
    if (result.success) {
      toast.success(task.completed ? 'Tarea reabierta' : 'Tarea completada');
    } else {
      toast.error('Error al actualizar la tarea');
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (window.confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      const result = await deleteTask(task.id);
      if (result.success) {
        toast.success('Tarea eliminada correctamente');
      } else {
        toast.error('Error al eliminar la tarea');
      }
    }
  };

  return (
    <Link to={`/tasks/${task.id}`} className="block">
      <div
        className={`card hover:shadow-lg transition-shadow ${
          task.completed ? 'opacity-60' : ''
        } ${overdue ? 'border-2 border-red-400' : ''}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3
              className={`text-lg font-semibold text-gray-800 dark:text-gray-100 truncate ${
                task.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
              }`}
            >
              {task.title}
            </h3>

            {task.description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 line-clamp-2">
                {task.description}
              </p>
            )}

            <div className="flex items-center gap-3 mt-3 flex-wrap">
              {category && (
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full bg-${category.color}-100 text-${category.color}-800`}
                >
                  {category.label}
                </span>
              )}

              {dueDateLabel && (
                <span
                  className={`text-xs font-medium ${
                    overdue ? 'text-red-600' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {overdue ? '⚠ ' : '📅 '}{dueDateLabel}
                </span>
              )}

              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  task.completed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {task.completed ? 'Completada' : 'Pendiente'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            <button
              onClick={handleToggleComplete}
              className={`text-sm px-3 py-1 rounded-lg font-medium transition-colors ${
                task.completed
                  ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {task.completed ? 'Reabrir' : 'Completar'}
            </button>

            <button
              onClick={handleDelete}
              className="text-sm px-3 py-1 rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
