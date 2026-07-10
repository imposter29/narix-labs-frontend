// Central place for the domain vocabulary so the whole app stays consistent
// and there are no magic strings scattered across components.

export const STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  DONE: 'done',
};

// Column definitions drive both rendering order and the "Move To" dropdown.
export const COLUMNS = [
  { id: STATUS.TODO, label: 'To Do' },
  { id: STATUS.IN_PROGRESS, label: 'In Progress' },
  { id: STATUS.DONE, label: 'Done' },
];

export const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const PRIORITIES = [PRIORITY.LOW, PRIORITY.MEDIUM, PRIORITY.HIGH];

export const TITLE_MAX_LENGTH = 80;

export const STORAGE_KEY = 'sprint-board:tasks';

export const TODOS_API = 'https://jsonplaceholder.typicode.com/todos?_limit=12';

// Debounce delay for search. Kept in the required 300-500ms range.
export const SEARCH_DEBOUNCE_MS = 350;
