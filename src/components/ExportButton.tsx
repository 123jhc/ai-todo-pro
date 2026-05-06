import { Download } from 'lucide-react';
import { useTodoContext } from '../context/TodoContext';
import { exportTodosToCsv } from '../utils/csv';

export default function ExportButton() {
  const { todos } = useTodoContext();

  return (
    <button
      onClick={() => exportTodosToCsv(todos)}
      disabled={todos.length === 0}
      className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
    >
      <Download className="w-4 h-4" />
      <span>导出 CSV</span>
    </button>
  );
}
