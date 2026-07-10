import { STATUS, PRIORITY } from './constants';

// Deterministic lookups derived from the todo id. Using the id (instead of
// Math.random) means the seeded board is stable across reloads and reviewers.
const PRIORITY_BY_ID = [PRIORITY.LOW, PRIORITY.MEDIUM, PRIORITY.HIGH];
const ASSIGNEE_BY_ID = ['John', 'Alice', 'Bob', 'Emma'];

// Converts a raw jsonplaceholder todo into our internal task shape.
export function mapTodoToTask(todo) {
  return {
    id: String(todo.id),
    title: todo.title,
    description: '',
    priority: PRIORITY_BY_ID[todo.id % 3],
    assignee: ASSIGNEE_BY_ID[todo.id % 4],
    status: todo.completed ? STATUS.DONE : STATUS.TODO,
  };
}

export function mapTodosToTasks(todos) {
  return todos.map(mapTodoToTask);
}
