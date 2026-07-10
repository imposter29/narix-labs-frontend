import { useEffect, useReducer, useRef } from 'react';
import { loadTasks, saveTasks } from '../utils/storage';
import { mapTodosToTasks } from '../utils/taskMapper';
import { TODOS_API } from '../utils/constants';

// A unique id for locally-created tasks. crypto.randomUUID is available in all
// modern browsers; the fallback keeps things working in older ones.
function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${idCounter++}`;
}
let idCounter = 0;

// Single reducer that owns the task list — our one source of truth. A reducer
// (over multiple useStates) is a good fit here because tasks change through a
// small, well-defined set of transitions (add/edit/delete/move/hydrate), and
// each transition is a pure function of the previous list. That keeps update
// logic in one place and easy to reason about.
function tasksReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.tasks;

    case 'ADD':
      return [action.task, ...state];

    case 'EDIT':
      return state.map((task) =>
        task.id === action.task.id ? { ...task, ...action.task } : task
      );

    case 'DELETE':
      return state.filter((task) => task.id !== action.id);

    case 'MOVE':
      return state.map((task) =>
        task.id === action.id ? { ...task, status: action.status } : task
      );

    default:
      return state;
  }
}

// Owns everything about the task list: loading/error lifecycle, the initial
// localStorage-or-fetch decision, persistence, and the CRUD action creators.
// App only consumes the returned API and never touches storage/fetch directly.
export function useTasks() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  const [status, dispatchStatus] = useReducer(
    (s, next) => ({ ...s, ...next }),
    { loading: true, error: null }
  );

  // Guards persistence so we never overwrite storage before initial hydration.
  const hydrated = useRef(false);

  // Initial load: read from localStorage if we have it, otherwise fetch once.
  useEffect(() => {
    let cancelled = false;

    const stored = loadTasks();
    if (stored) {
      dispatch({ type: 'HYDRATE', tasks: stored });
      dispatchStatus({ loading: false });
      hydrated.current = true;
      return;
    }

    async function fetchSeedData() {
      try {
        const res = await fetch(TODOS_API);
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const todos = await res.json();
        if (cancelled) return;
        dispatch({ type: 'HYDRATE', tasks: mapTodosToTasks(todos) });
      } catch {
        if (cancelled) return;
        // Non-fatal: surface an error but leave the board usable (empty).
        dispatchStatus({ error: 'Could not load starter tasks. You can still add your own.' });
      } finally {
        if (!cancelled) {
          dispatchStatus({ loading: false });
          hydrated.current = true;
        }
      }
    }

    fetchSeedData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist on every change once we're hydrated. Deriving persistence from
  // state (rather than saving inside each handler) means we can never forget
  // to save after a mutation.
  useEffect(() => {
    if (hydrated.current) saveTasks(tasks);
  }, [tasks]);

  const addTask = (data) => dispatch({ type: 'ADD', task: { id: createId(), ...data } });
  const editTask = (task) => dispatch({ type: 'EDIT', task });
  const deleteTask = (id) => dispatch({ type: 'DELETE', id });
  const moveTask = (id, newStatus) => dispatch({ type: 'MOVE', id, status: newStatus });

  return {
    tasks,
    loading: status.loading,
    error: status.error,
    addTask,
    editTask,
    deleteTask,
    moveTask,
  };
}
