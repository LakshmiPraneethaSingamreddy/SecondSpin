"use client";

import { useEffect, useState } from "react";

// Hydration-safe localStorage state. Starts with `initial` on the server and
// first client render, then loads the saved value. All access is try/catch'd
// because storage can throw (private mode, blocked cookies).
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value, ready]);

  return [value, setValue] as const;
}
