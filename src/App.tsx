import { useState, useMemo } from 'react';
import { TodoProvider, useTodoContext } from './context/TodoContext';
import { DEFAULT_FILTER, type FilterState } from './types/todo';
import TodoHeader from './components/TodoHeader';
import TodoStats from './components/TodoStats';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import ExportButton from './components/ExportButton';

function TodoApp() {
  const { todos, loaded } = useTodoContext();
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);

  const categories = useMemo(() => {
    const set = new Set(todos.map((t) => t.category));
    return Array.from(set).sort();
  }, [todos]);

  if (!loaded) {
    return (
      <div className="max-w-2xl mx-auto p-4">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="h-24 bg-gray-200 rounded-xl" />
          <div className="h-12 bg-gray-200 rounded-xl" />
          <div className="h-64 bg-gray-200 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <TodoHeader />
      <TodoStats />

      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1">
          <SearchBar value={filter.searchQuery} onChange={(q) => setFilter({ ...filter, searchQuery: q })} />
        </div>
        <ExportButton />
      </div>

      <FilterBar filter={filter} categories={categories} onFilterChange={setFilter} />
      <AddTodoForm />
      <TodoList todos={todos} filter={filter} />
    </div>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}
