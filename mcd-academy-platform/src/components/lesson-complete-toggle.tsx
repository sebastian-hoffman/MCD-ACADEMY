"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "mcd-progress";

type LessonCompleteToggleProps = {
  lessonId: string;
};

export function LessonCompleteToggle({ lessonId }: LessonCompleteToggleProps) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as string[];
      setCompleted(parsed.includes(lessonId));
    } catch {
      setCompleted(false);
    }
  }, [lessonId]);

  function toggle() {
    const raw = localStorage.getItem(STORAGE_KEY);
    let parsed: string[] = [];

    if (raw) {
      try {
        parsed = JSON.parse(raw) as string[];
      } catch {
        parsed = [];
      }
    }

    const next = completed ? parsed.filter((id) => id !== lessonId) : [...new Set([...parsed, lessonId])];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setCompleted(!completed);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--ink-strong)] hover:bg-[var(--paper)]"
    >
      {completed ? "Marcar como pendiente" : "Marcar como completada"}
    </button>
  );
}
