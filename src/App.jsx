import { useMemo, useState } from 'react';
import styles from './App.module.css';
import Header from './components/Header/Header';
import TaskColumn from './components/TaskColumn/TaskColumn';
import Modal from './components/Modal/Modal';
import TaskForm from './components/TaskForm/TaskForm';
import { useTasks } from './hooks/useTasks';
import { useDebounce } from './hooks/useDebounce';
import { COLUMNS, SEARCH_DEBOUNCE_MS } from './utils/constants';

export default function App() {
  const { tasks, loading, error, addTask, editTask, deleteTask, moveTask } =
    useTasks();

  // Filter/search state lives here — it's UI state, separate from task data.
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');

  // Debounce the search term so filtering only re-runs after the user pauses.
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);

  // `editing` holds the task being edited; `isFormOpen` also covers "add".
  const [editingTask, setEditingTask] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Assignee options are DERIVED from tasks, so the dropdown always matches
  // reality instead of being a second copy of the data we must keep in sync.
  const assigneeOptions = useMemo(() => {
    const names = tasks.map((t) => t.assignee).filter(Boolean);
    return [...new Set(names)].sort();
  }, [tasks]);

  // Single derivation: apply all three filters. Combining them here (rather
  // than storing a filtered list) means there's one source of truth — `tasks`.
  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter;
      const matchesAssignee =
        assigneeFilter === 'all' || task.assignee === assigneeFilter;
      const matchesSearch =
        query === '' || task.title.toLowerCase().includes(query);
      return matchesPriority && matchesAssignee && matchesSearch;
    });
  }, [tasks, priorityFilter, assigneeFilter, debouncedSearch]);

  const openAddForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };
  const openEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };
  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = (data) => {
    if (editingTask) editTask(data);
    else addTask(data);
    closeForm();
  };

  const hasNoTasks = !loading && tasks.length === 0;
  const hasNoResults = !loading && tasks.length > 0 && filteredTasks.length === 0;

  return (
    <div className={styles.app}>
      <Header
        search={search}
        onSearchChange={setSearch}
        priority={priorityFilter}
        assignee={assigneeFilter}
        assigneeOptions={assigneeOptions}
        onPriorityChange={setPriorityFilter}
        onAssigneeChange={setAssigneeFilter}
        onAddTask={openAddForm}
      />

      <main className={styles.main}>
        {error && <p className={styles.error} role="alert">{error}</p>}

        {loading && <p className={styles.status}>Loading tasks…</p>}

        {hasNoTasks && (
          <p className={styles.status}>
            Your board is empty. Click “Add Task” to create your first task.
          </p>
        )}

        {hasNoResults && (
          <p className={styles.status}>No tasks match your filters.</p>
        )}

        {!loading && tasks.length > 0 && (
          <div className={styles.board}>
            {COLUMNS.map((column) => (
              <TaskColumn
                key={column.id}
                column={column}
                tasks={filteredTasks.filter((t) => t.status === column.id)}
                onEdit={openEditForm}
                onDelete={deleteTask}
                onMove={moveTask}
              />
            ))}
          </div>
        )}
      </main>

      {isFormOpen && (
        <Modal
          title={editingTask ? 'Edit Task' : 'Add Task'}
          onClose={closeForm}
        >
          <TaskForm
            initialTask={editingTask}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Modal>
      )}
    </div>
  );
}
