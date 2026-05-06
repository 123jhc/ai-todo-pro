import { useState } from 'react';
import { Trash2, Edit3, Circle, CheckCircle2, AlertCircle, AlertTriangle, Minus } from 'lucide-react';
import type { Todo, Priority } from '../types/todo';
import { PRIORITY_LABELS } from '../types/todo';
import { useTodoContext } from '../context/TodoContext';
import EditTodoModal from './EditTodoModal';

interface TodoItemProps {
  todo: Todo;
}

const priorityIcon: Record<Priority, React.ReactNode> = {
  high: <AlertCircle className="w-4 h-4 text-red-500" />,
  medium: <AlertTriangle className="w-4 h-4 text-amber-500" />,
  low: <Minus className="w-4 h-4 text-gray-400" />,
};

export default function TodoItem({ todo }: TodoItemProps) {
  const { dispatch } = useTodoContext();
  const [editing, setEditing] = useState(false);

  const isOverdue =
    todo.status === 'pending' && todo.dueDate && new Date(todo.dueDate) < new Date(new Date().toDateString());

  return (
    <>
      <div
        className={`group flex items-start gap-3 p-3 rounded-lg border transition-colors ${
          todo.status === 'completed'
            ? 'bg-gray-50 border-gray-200'
            : isOverdue
              ? 'bg-red-50 border-red-200'
              : 'bg-white border-gray-200 hover:border-gray-300'
        }`}
      >
        <button
          onClick={() => dispatch({ type: 'TOGGLE', payload: { id: todo.id } })}
          className="mt-0.5 cursor-pointer shrink-0"
          title={todo.status === 'completed' ? '标记为未完成' : '标记为已完成'}
        >
          {todo.status === 'completed' ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`font-medium text-sm ${
                todo.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900'
              }`}
            >
              {todo.title}
            </span>
            {priorityIcon[todo.priority]}
            <span className="text-xs text-gray-400">({PRIORITY_LABELS[todo.priority]})</span>
          </div>

          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
            {todo.dueDate && (
              <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                截止: {todo.dueDate}
                {isOverdue && ' (已逾期)'}
              </span>
            )}
            <span className="bg-gray-100 px-1.5 py-0.5 rounded">{todo.category}</span>
          </div>
        </div>

        <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
            title="编辑"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (window.confirm('确定要删除这个任务吗？')) {
                dispatch({ type: 'DELETE', payload: { id: todo.id } });
              }
            }}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
            title="删除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {editing && <EditTodoModal todo={todo} onClose={() => setEditing(false)} />}
    </>
  );
}
