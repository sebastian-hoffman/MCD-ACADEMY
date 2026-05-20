"use client";

import { FormEvent, useState } from "react";

type DraftLesson = {
  title: string;
  moduleSlug: string;
  coverImage: string;
  duration: string;
  youtubeId: string;
  summary: string;
};

const STORAGE_KEY = "mcd-admin-drafts";

export function AdminComposer() {
  const [draft, setDraft] = useState<DraftLesson>({
    title: "",
    moduleSlug: "primeros-pasos-bitcoin",
    coverImage: "",
    duration: "06:00",
    youtubeId: "",
    summary: "",
  });
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = localStorage.getItem(STORAGE_KEY);
    const entries = raw ? (JSON.parse(raw) as DraftLesson[]) : [];
    entries.push(draft);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    setMessage("Borrador guardado en localStorage. Lista para migrar a DB cuando conectemos backend.");
    setDraft({
      title: "",
      moduleSlug: "primeros-pasos-bitcoin",
      coverImage: "",
      duration: "06:00",
      youtubeId: "",
      summary: "",
    });
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm">
      <h2 className="font-display text-2xl">Nueva leccion (borrador)</h2>

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Titulo</label>
      <input
        required
        value={draft.title}
        onChange={(event) => setDraft({ ...draft, title: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
      />

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Modulo</label>
      <select
        value={draft.moduleSlug}
        onChange={(event) => setDraft({ ...draft, moduleSlug: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
      >
        <option value="primeros-pasos-bitcoin">Primeros pasos en Bitcoin</option>
        <option value="mentalidad-largo-plazo">Mentalidad de largo plazo</option>
        <option value="educacion-financiera-decisiones">Educacion financiera y decisiones</option>
        <option value="bitcoin-mundo-real">Bitcoin en el mundo real</option>
        <option value="modelos-analisis">Modelos y herramientas de analisis</option>
      </select>

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Foto (URL)</label>
      <input
        value={draft.coverImage}
        onChange={(event) => setDraft({ ...draft, coverImage: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
        placeholder="https://..."
      />

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Duracion</label>
      <input
        required
        value={draft.duration}
        onChange={(event) => setDraft({ ...draft, duration: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
      />

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Youtube ID</label>
      <input
        required
        value={draft.youtubeId}
        onChange={(event) => setDraft({ ...draft, youtubeId: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
      />

      <label className="mt-4 block text-sm font-semibold text-[var(--ink-soft)]">Resumen</label>
      <textarea
        required
        rows={3}
        value={draft.summary}
        onChange={(event) => setDraft({ ...draft, summary: event.target.value })}
        className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
      />

      <button type="submit" className="mt-6 rounded-full bg-[var(--cta)] px-5 py-2 text-sm font-semibold text-white">
        Guardar borrador
      </button>

      {message ? <p className="mt-4 text-sm text-[var(--ink-soft)]">{message}</p> : null}
    </form>
  );
}
