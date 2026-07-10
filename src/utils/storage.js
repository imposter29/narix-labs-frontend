import { STORAGE_KEY } from './constants';

// Thin wrapper around localStorage so the rest of the app never touches the
// Web Storage API directly. This keeps persistence in one place and makes it
// trivial to swap for another backend later.

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null; // null => nothing persisted yet (first load).
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    // Corrupted / unavailable storage should not crash the app.
    return null;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Quota errors etc. are non-fatal; the in-memory state still works.
  }
}
