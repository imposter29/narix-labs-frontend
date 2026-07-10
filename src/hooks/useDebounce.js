import { useEffect, useState } from 'react';

// Returns a debounced copy of `value` that only updates after `delay` ms of
// no changes. We debounce the search *value* (not the input handler) so the
// input stays fully controlled and instantly responsive, while the expensive
// filtering downstream only re-runs after the user pauses typing.
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Clearing the previous timer on each keystroke is what makes it debounce.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
