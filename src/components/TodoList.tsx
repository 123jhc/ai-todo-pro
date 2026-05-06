import { useMemo } from 'react';
import { ClipboardList } from 'lucide-react';
import type { Todo, FilterState } from '../types/todo';
import { PRIORITY_ORDER } from '../types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  filter: FilterState;
}

export default function TodoList({ todos, filter }: TodoListProps) {
  const filtered = useMemo(() => {
    let result = [...todos];

    // Search
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }

    // Status filter
    if (filter.status !== 'all') {
      result = result.filter((t) => t.status === filter.status);
    }

    // Priority filter
    if (filter.priority !== 'all') {
      result = result.filter((t) => t.priority === filter.priority);
    }

    // Category filter
    if (filter.category !== 'all') {
      result = result.filter((t) => t.category === filter.category);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      switch (filter.sortBy) {
        case 'dueDate':
          cmp = a.dueDate.localeCompare(b.dueDate);
          break;
        case 'priority':
          cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
          break;
        case 'createdAt':
          cmp = a.createdAt.localeCompare(b.createdAt);
          break;
      }
      return filter.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [todos, filter]);

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <ClipboardList className="w-12 h-12 mb-3" />
        <p className="text-sm">
          {todos.length === 0 ? '还没有任务，点击上方按钮添加' : '没有匹配的任务'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
