import { useState } from 'react';
import styles from './TaskForm.module.css';
import { PRIORITIES, PRIORITY, TITLE_MAX_LENGTH } from '../../utils/constants';

// One form for both creating and editing. When `initialTask` is passed we are
// editing (and preserve id + status); otherwise we are creating a new task.
export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({
    title: initialTask?.title ?? '',
    description: initialTask?.description ?? '',
    priority: initialTask?.priority ?? PRIORITY.MEDIUM,
    assignee: initialTask?.assignee ?? '',
  }));

  const trimmedTitle = values.title.trim();
  // Single source of validity, reused for the disabled state and on submit.
  const isTitleValid =
    trimmedTitle.length > 0 && trimmedTitle.length <= TITLE_MAX_LENGTH;

  const handleChange = (field) => (e) =>
    setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isTitleValid) return;
    onSubmit({
      ...initialTask,
      title: trimmedTitle,
      description: values.description.trim(),
      priority: values.priority,
      assignee: values.assignee.trim(),
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="task-title">Title</label>
        <input
          id="task-title"
          type="text"
          value={values.title}
          onChange={handleChange('title')}
          maxLength={TITLE_MAX_LENGTH}
          placeholder="What needs to be done?"
          aria-required="true"
          autoFocus
        />
        <span className={styles.charCount}>
          {trimmedTitle.length}/{TITLE_MAX_LENGTH}
        </span>
      </div>

      <div className={styles.field}>
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          value={values.description}
          onChange={handleChange('description')}
          rows={3}
          placeholder="Add more detail (optional)"
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={values.priority}
            onChange={handleChange('priority')}
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="task-assignee">Assignee</label>
          <input
            id="task-assignee"
            type="text"
            value={values.assignee}
            onChange={handleChange('assignee')}
            placeholder="Unassigned"
          />
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className={styles.primary}
          disabled={!isTitleValid}
        >
          {initialTask ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
