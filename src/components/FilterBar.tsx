import type { Priority } from '../types/todo';
import type { FilterState } from '../types/todo';
import { PRIORITY_LABELS } from '../types/todo';
import { ListFilter } from 'lucide-react';

interface FilterBarProps {
  filter: FilterState;
  categories: string[];
  onFilterChange: (filter: FilterState) => void;
}

export default function FilterBar({ filter, categories, onFilterChange }: FilterBarProps) {
  const set = (patch: Partial<FilterState>) => onFilterChange({ ...filter, ...patch });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 mb-4">
      <div className="flex items-center gap-2 mb-2">
        <ListFilter className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-600">筛选</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <select
          value={filter.status}
          onChange={(e) => set({ status: e.target.value as FilterState['status'] })}
          className="text-sm border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">全部状态</option>
          <option value="pending">待完成</option>
          <option value="completed">已完成</option>
        </select>

        <select
          value={filter.priority}
          onChange={(e) => set({ priority: e.target.value as Priority | 'all' })}
          className="text-sm border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">全部优先级</option>
          {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          value={filter.category}
          onChange={(e) => set({ category: e.target.value })}
          className="text-sm border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">全部分类</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={`${filter.sortBy}-${filter.sortOrder}`}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split('-') as [FilterState['sortBy'], FilterState['sortOrder']];
            set({ sortBy, sortOrder });
          }}
          className="text-sm border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="createdAt-desc">最新优先</option>
          <option value="createdAt-asc">最早优先</option>
          <option value="dueDate-asc">截止日期 ↑</option>
          <option value="dueDate-desc">截止日期 ↓</option>
          <option value="priority-desc">优先级 ↓</option>
          <option value="priority-asc">优先级 ↑</option>
        </select>
      </div>
    </div>
  );
}
