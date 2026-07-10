import styles from './TaskColumn.module.css';
import TaskCard from '../TaskCard/TaskCard';

// A single Kanban column. The count is derived from the tasks passed in, so it
// is always live and never stored separately (single source of truth).
export default function TaskColumn({ column, tasks, onEdit, onDelete, onMove }) {
  return (
    <section className={styles.column} aria-label={`${column.label} column`}>
      <header className={styles.header}>
        <h2 className={styles.title}>{column.label}</h2>
        <span className={styles.count} aria-label={`${tasks.length} tasks`}>
          {tasks.length}
        </span>
      </header>

      <div className={styles.list}>
        {tasks.length === 0 ? (
          <p className={styles.empty}>No tasks here.</p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))
        )}
      </div>
    </section>
  );
}
