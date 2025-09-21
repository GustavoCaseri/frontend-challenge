import { useState, useEffect } from "react";

export function useLocalStorage<T>(item: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    // só roda no browser
    const stored = localStorage.getItem(item);
    if (stored) setValue(JSON.parse(stored));
  }, [item]);

  const updateLocalStorage = (newValue: T) => {
    setValue(newValue);
    if (typeof window !== "undefined") {
      localStorage.setItem(item, JSON.stringify(newValue));
    }
  };

  return { value, updateLocalStorage };
}
