import { useEffect, useState } from "react";

// Works like useState, but remembers the value in this browser.
export function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be blocked; the site still works without it.
    }
  }, [key, value]);

  return [value, setValue];
}
