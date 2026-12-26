import { useEffect, useState } from "react";

export function usePersistentState(k, defaultValue) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ts2." + k)) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("ts2." + k, JSON.stringify(value));
    } catch {}
  }, [value, k]);
  return [value, set];
}
