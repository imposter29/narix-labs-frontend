import styles from './TaskCard.module.css';
import { COLUMNS } from '../../utils/constants';

// Presentational card for a single task. All state changes are delegated up
// through callbacks so the card itself stays purely presentational.
export default function TaskCard({ task, onEdit, onDelete, onMove }) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span
          className={`${styles.badge} ${styles[task.priority]}`}
          aria-label={`Priority: ${task.priority}`}
        >
          {task.priority}
        </span>
        <div className={styles.iconActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => onEdit(task)}
            aria-label={`Edit task: ${task.title}`}
          >
            Edit
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.danger}`}
            onClick={() => onDelete(task.id)}
            aria-label={`Delete task: ${task.title}`}
          >
            Delete
          </button>
        </div>
      </div>

      <h3 className={styles.title}>{task.title}</h3>
      {task.description && <p className={styles.description}>{task.description}</p>}

      <div className={styles.footer}>
        <span className={styles.assignee}>
          {task.assignee ? task.assignee : 'Unassigned'}
        </span>

        <label className={styles.moveLabel}>
          <span className={styles.srOnly}>Move task to column</span>
          <select
            className={styles.moveSelect}
            value={task.status}
            onChange={(e) => onMove(task.id, e.target.value)}
          >
            {COLUMNS.map((column) => (
              <option key={column.id} value={column.id}>
                Move to: {column.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </article>
  );
}
