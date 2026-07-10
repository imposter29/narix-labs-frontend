import styles from './SearchBar.module.css';

// Controlled search input. It only reports raw keystrokes upward; the
// debouncing that protects the filtering work lives in App via useDebounce,
// keeping this component simple and reusable.
export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor="search" className={styles.srOnly}>
        Search tasks by title
      </label>
      <input
        id="search"
        type="search"
        className={styles.input}
        placeholder="Search by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
