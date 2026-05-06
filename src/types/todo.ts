export type Priority = 'high' | 'medium' | 'low';

export type TodoStatus = 'pending' | 'completed';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  dueDate: string;       // YYYY-MM-DD
  priority: Priority;
  category: string;
  status: TodoStatus;
  createdAt: string;     // ISO string
}

export interface FilterState {
  searchQuery: string;
  category: string;
  priority: Priority | 'all';
  status: 'all' | TodoStatus;
  sortBy: 'dueDate' | 'priority' | 'createdAt';
  sortOrder: 'asc' | 'desc';
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const DEFAULT_FILTER: FilterState = {
  searchQuery: '',
  category: 'all',
  priority: 'all',
  status: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};
