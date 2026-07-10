import styles from './Header.module.css';
import SearchBar from '../SearchBar/SearchBar';
import FilterBar from '../FilterBar/FilterBar';

// Top bar: brand + all board controls. It's a layout/composition component —
// it owns no state itself and just forwards props to the control components.
export default function Header({
  search,
  onSearchChange,
  priority,
  assignee,
  assigneeOptions,
  onPriorityChange,
  onAssigneeChange,
  onAddTask,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.brandRow}>
        <h1 className={styles.brand}>Sprint Board</h1>
        <button type="button" className={styles.addButton} onClick={onAddTask}>
          + Add Task
        </button>
      </div>

      <div className={styles.controls}>
        <SearchBar value={search} onChange={onSearchChange} />
        <FilterBar
          priority={priority}
          assignee={assignee}
          assigneeOptions={assigneeOptions}
          onPriorityChange={onPriorityChange}
          onAssigneeChange={onAssigneeChange}
        />
      </div>
    </header>
  );
}
