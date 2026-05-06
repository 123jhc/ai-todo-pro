import { BarChart3 } from 'lucide-react';
import { useTodoContext } from '../context/TodoContext';

export default function TodoStats() {
  const { stats } = useTodoContext();
  const rate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-5 h-5 text-gray-600" />
        <h2 className="font-semibold text-gray-700">统计</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatItem label="全部" value={stats.total} color="text-gray-900" />
        <StatItem label="待完成" value={stats.pending} color="text-amber-600" />
        <StatItem label="已完成" value={stats.completed} color="text-green-600" />
        <StatItem label="已逾期" value={stats.overdue} color="text-red-600" />
      </div>
      {stats.total > 0 && (
        <div className="mt-3">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>完成率</span>
            <span>{rate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${rate}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatItem({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
