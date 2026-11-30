"use client";

import { useCallback, useEffect, useState } from "react";
import { PARTS, type PartId } from "../content";

// v3: the story was rewritten, so progress saved against the old parts is not resumed.
const KEY = "jasmine-chapter-ii:v3";

interface Saved {
  part: number;
  completed: PartId[];
}

const VALID = new Set<string>(PARTS.map((p) => p.id));

function read(): Saved | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<Saved>;
    const part = typeof v.part === "number" && v.part >= 0 && v.part < PARTS.length ? v.part : 0;
    const completed = Array.isArray(v.completed) ? v.completed.filter((id): id is PartId => VALID.has(id)) : [];
    return { part, completed };
  } catch {
    return null;
  }
}

function write(v: Saved) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* Private mode or blocked storage: progress simply isn't remembered. */
  }
}

/** Remembers which part she reached and which stars she has collected. */
export function useProgress() {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [completed, setCompleted] = useState<PartId[]>([]);

  useEffect(() => {
    const s = read();
    setSaved(s);
    if (s) setCompleted(s.completed);
  }, []);

  const complete = useCallback((id: PartId) => {
    setCompleted((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const remember = useCallback(
    (part: number) => write({ part, completed }),
    [completed],
  );

  const reset = useCallback(() => {
    setCompleted([]);
    setSaved(null);
    write({ part: 0, completed: [] });
  }, []);

  return { saved, completed, complete, remember, reset };
}
