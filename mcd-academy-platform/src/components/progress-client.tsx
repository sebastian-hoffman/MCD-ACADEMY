"use client";

import { useEffect, useMemo, useState } from "react";

type ProgressClientProps = {
  lessonIds: string[];
};

const STORAGE_KEY = "mcd-progress";

export function ProgressClient({ lessonIds }: ProgressClientProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as string[];
      setCompletedIds(parsed);
    } catch {
      setCompletedIds([]);
    }
  }, []);

  const percentage = useMemo(() => {
    if (!lessonIds.length) {
      return 0;
    }
    const done = lessonIds.filter((id) => completedIds.includes(id)).length;
    return Math.round((done / lessonIds.length) * 100);
  }, [lessonIds, completedIds]);

  return (
    <section className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
        Progreso total
      </h3>
      <p className="mt-2 text-4xl font-semibold text-[var(--ink-strong)]">{percentage}%</p>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-[var(--line)]">
        <div
          className="h-full rounded-full bg-[var(--cta)] transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-[var(--ink-soft)]">
        Avanza modulo por modulo para desbloquear tu certificado.
      </p>
    </section>
  );
}
