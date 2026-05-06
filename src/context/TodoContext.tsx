import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Todo, TodoStats } from '../types/todo';
import { loadTodos, saveTodos } from '../utils/storage';

/* ---------- State ---------- */
interface TodoState {
  todos: Todo[];
  loaded: boolean;
}

const initialState: TodoState = { todos: [], loaded: false };

/* ---------- Actions ---------- */
type TodoAction =
  | { type: 'LOAD'; payload: Todo[] }
  | { type: 'ADD'; payload: Todo }
  | { type: 'UPDATE'; payload: Todo }
  | { type: 'DELETE'; payload: { id: string } }
  | { type: 'TOGGLE'; payload: { id: string } };

function reducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'LOAD':
      return { todos: action.payload, loaded: true };

    case 'ADD':
      return { ...state, todos: [action.payload, ...state.todos] };

    case 'UPDATE':
      return {
        ...state,
        todos: state.todos.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };

    case 'DELETE':
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload.id),
      };

    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id
            ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' as const }
            : t
        ),
      };

    default:
      return state;
  }
}

/* ---------- Context ---------- */
interface TodoContextValue {
  todos: Todo[];
  loaded: boolean;
  dispatch: React.Dispatch<TodoAction>;
  stats: TodoStats;
}

const TodoContext = createContext<TodoContextValue | null>(null);

/* ---------- Provider ---------- */
export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadTodos();
    dispatch({ type: 'LOAD', payload: stored });
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (state.loaded) {
      saveTodos(state.todos);
    }
  }, [state.todos, state.loaded]);

  const stats: TodoStats = {
    total: state.todos.length,
    completed: state.todos.filter((t) => t.status === 'completed').length,
    pending: state.todos.filter((t) => t.status === 'pending').length,
    overdue: state.todos.filter(
      (t) => t.status === 'pending' && t.dueDate && new Date(t.dueDate) < new Date(new Date().toDateString())
    ).length,
  };

  return (
    <TodoContext.Provider value={{ todos: state.todos, loaded: state.loaded, dispatch, stats }}>
      {children}
    </TodoContext.Provider>
  );
}

/* ---------- Hook ---------- */
export function useTodoContext() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodoContext must be used within TodoProvider');
  return ctx;
}
