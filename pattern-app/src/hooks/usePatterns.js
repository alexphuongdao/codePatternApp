import { useState, useEffect } from "react";
import { defaultPatterns } from "../data/defaultPatterns";

const STORAGE_KEY = "pattern-trainer-patterns";

export function usePatterns() {
  const [patterns, setPatterns] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultPatterns;
      }
    }
    return defaultPatterns;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patterns));
  }, [patterns]);

  const addPattern = (pattern) => {
    const nextId = patterns.length > 0
      ? Math.max(...patterns.map((p) => p.id)) + 1
      : 1;
    const newPattern = { ...pattern, id: nextId };
    setPatterns((prev) => [...prev, newPattern]);
    return newPattern;
  };

  const deletePattern = (id) => {
    setPatterns((prev) => prev.filter((p) => p.id !== id));
  };

  const resetToDefaults = () => {
    setPatterns(defaultPatterns);
  };

  return { patterns, addPattern, deletePattern, resetToDefaults };
}
