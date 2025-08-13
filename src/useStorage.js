import { useState, useEffect } from "react";

export function useStorage(key, initialValue, type = "local") {
  const storage = type === "session" ? sessionStorage : localStorage;

  const [value, setValue] = useState(() => {
    const stored = storage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    storage.setItem(key, JSON.stringify(value));
  }, [key, value, storage]);

  return [value, setValue];
}
