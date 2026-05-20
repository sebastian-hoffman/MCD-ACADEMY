"use client";

import Link from "next/link";
import { useState } from "react";

const DIFFICULTY_LEVELS = ["Principiante", "Intermedio", "Avanzado"];

type Lesson = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  duration: number;
  audience: "public" | "private";
  moduleId: string;
  moduleTitle: string;
  moduleSlug: string;
  areaId: string;
  moduleCoverImage?: string;
};

type Area = {
  id: string;
  title: string;
  objective: string;
  tone: string;
  expectedFeeling: string;
};

export function AcademiaClient({
  lessons,
  areas,
}: {
  lessons: Lesson[];
  areas: Area[];
}) {
  const [selectedArea, setSelectedArea] = useState(areas[0]?.id || "area-1");
  const [selectedLevel, setSelectedLevel] = useState("Principiante");

  const currentArea = areas.find((a) => a.id === selectedArea);
  const filteredLessons = lessons.filter((lesson) => lesson.areaId === selectedArea);

  return (
    <div>
      {/* Header */}
      <div className="border-b border-white/10 bg-[var(--surface-container)] px-5 py-8 md:px-16">
        <div className="mx-auto max-w-screen-2xl">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
            <Link href="/" className="hover:text-[var(--secondary)]">
              Inicio
            </Link>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-[var(--secondary)] font-semibold">{currentArea?.title}</span>
          </nav>
          <h1
            className="mb-3 text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {currentArea?.title}
          </h1>
          <p className="max-w-3xl text-lg text-[var(--on-surface-variant)]">
            {currentArea?.objective}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-screen-2xl px-5 py-12 md:px-16">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters */}
          <aside className="w-full shrink-0 lg:w-72">
            <div className="glass-card rounded-xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3
                  className="text-xl font-bold text-[var(--secondary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Filtros
                </h3>
                <button className="text-sm font-semibold text-[var(--on-surface-variant)] hover:text-[var(--secondary)]">
                  Limpiar
                </button>
              </div>

              {/* Áreas */}
              <div className="mb-8">
                <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[var(--on-surface-variant)]">
                  Área Temática
                </label>
                <div className="space-y-2">
                  {areas.map((area) => (
                    <button
                      key={area.id}
                      onClick={() => setSelectedArea(area.id)}
                      className={`w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        selectedArea === area.id
                          ? "bg-[var(--secondary)] text-white"
                          : "text-[var(--on-surface-variant)] hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {area.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Nivel */}
              <div className="mb-8">
                <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[var(--on-surface-variant)]">
                  Nivel
                </label>
                <div className="flex flex-wrap gap-2">
                  {DIFFICULTY_LEVELS.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                        selectedLevel === level
                          ? "border border-[var(--secondary)] bg-[var(--secondary)]/10 text-[var(--secondary)]"
                          : "border border-white/10 text-[var(--on-surface-variant)] hover:border-white/30"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Learning Streak */}
              <div className="relative overflow-hidden rounded-xl border border-[var(--secondary)]/20 bg-[var(--primary-container)] p-6">
                <div className="relative z-10">
                  <h4
                    className="mb-2 text-lg font-bold text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Estrias de Aprendizaje
                  </h4>
                  <p className="mb-4 text-sm text-[var(--on-surface-variant)]">
                    Has visto 4 videos esta semana. ¡Sigue adelante!
                  </p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-container)]">
                    <div
                      className="h-full bg-[var(--secondary)] shadow-[0_0_12px_rgba(247,144,31,0.5)]"
                      style={{ width: "80%" }}
                    />
                  </div>
                </div>
                <div className="absolute right-0 top-0 p-4 opacity-20">
                  <span
                    className="material-symbols-outlined text-6xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    trending_up
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid Content */}
          <div className="flex-grow">
            {/* Filter Info + View Toggle */}
            <div className="mb-8 flex items-center justify-between">
              <p className="text-sm text-[var(--on-surface-variant)]">
                Mostrando <span className="font-bold text-white">{filteredLessons.length}</span> lecciones
              </p>
              <div className="flex gap-2">
                <button className="rounded-lg p-2 text-[var(--secondary)] hover:bg-[var(--surface-container)] transition-colors">
                  <span className="material-symbols-outlined">grid_view</span>
                </button>
                <button className="rounded-lg p-2 text-[var(--on-surface-variant)] hover:bg-[var(--surface-container)] transition-colors hover:text-white">
                  <span className="material-symbols-outlined">list</span>
                </button>
              </div>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/academia/${lesson.moduleSlug}/${lesson.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl transition-all border border-white/10 hover:border-[var(--secondary)]/30 shadow-xl hover:shadow-[0_0_30px_rgba(247,144,31,0.2)]"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-black">
                    {lesson.moduleCoverImage ? (
                      <img
                        src={lesson.moduleCoverImage}
                        alt={lesson.title}
                        className="h-full w-full object-cover grayscale-[25%] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[var(--surface-container)]" />
                    )}
                    {/* Play button overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-all group-hover:opacity-100 flex items-center justify-center">
                      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[var(--secondary)] text-white shadow-2xl transform scale-90 group-hover:scale-100 transition-transform">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1", marginLeft: "2px" }}>
                          play_arrow
                        </span>
                      </div>
                    </div>
                    {/* Duration badge */}
                    <div className="absolute bottom-3 right-3 rounded-lg bg-black/90 px-3 py-1.5 text-xs font-mono text-white backdrop-blur-md border border-white/20">
                      {lesson.duration}:00
                    </div>
                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 h-1.5 w-full bg-white/10">
                      <div className="h-full bg-[var(--secondary)] w-[45%] shadow-[0_0_8px_rgba(247,144,31,0.6)]" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-grow flex-col p-5 bg-gradient-to-br from-[var(--surface-container)] to-[var(--surface-container-low)]">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full border border-[var(--secondary)]/30 bg-[var(--secondary)]/15 px-2.5 py-1 text-xs font-bold uppercase tracking-tight text-[var(--secondary)]">
                        {lesson.audience === "public" ? "Público" : "Premium"}
                      </span>
                      <span className="text-xs text-[var(--on-surface-variant)]">
                        {lesson.moduleTitle}
                      </span>
                    </div>
                    <h3
                      className="mb-3 line-clamp-2 text-base font-bold transition-colors group-hover:text-[var(--secondary)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {lesson.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-[var(--on-surface-variant)]">
                      {lesson.summary}
                    </p>

                    {/* Footer */}
                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--secondary)]/20 text-xs font-bold text-[var(--secondary)]">
                          MCD
                        </div>
                        <span className="text-xs font-semibold text-[var(--on-surface-variant)]">
                          MCD
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                        className="text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-colors"
                      >
                        <span className="material-symbols-outlined">bookmark</span>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredLessons.length === 0 && (
              <div className="rounded-xl border border-dashed border-white/10 bg-[var(--surface-container)] p-12 text-center">
                <p className="text-[var(--on-surface-variant)]">No hay contenido en esta área aún.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
