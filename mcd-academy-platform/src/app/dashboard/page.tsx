import Link from "next/link";
import { redirect } from "next/navigation";
import { academyModules, learningTracks } from "@/lib/content";
import { getSession } from "@/lib/session";
import { ProgressClient } from "@/components/progress-client";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?next=/dashboard");
  }

  const allLessonIds = academyModules.flatMap((module) => module.lessons.map((lesson) => lesson.id));

  return (
    <section className="mx-auto max-w-screen-2xl space-y-8 px-4 py-12 md:px-8">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm md:p-7">
        <p className="text-sm uppercase tracking-[0.16em] text-[var(--accent)]">Panel de alumno</p>
        <h1 className="mt-2 font-display text-3xl text-[var(--cta-dark)]">Hola, {session.name}</h1>
        <p className="mt-3 max-w-3xl text-[var(--ink-soft)]">
          Este espacio esta pensado para acompanarte paso a paso. Avanza por recorridos,
          consolida conceptos y toma decisiones con mas calma y conviccion.
        </p>
      </div>

      <ProgressClient lessonIds={allLessonIds} />

      <section className="grid gap-4 md:grid-cols-3">
        {learningTracks.map((track) => (
          <article key={track.id} className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl">{track.title}</h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">{track.description}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/academia" className="rounded-full bg-[var(--cta)] px-5 py-2 text-sm font-semibold text-white">
          Continuar aprendizaje
        </Link>
        <Link
          href="/certificado"
          className="rounded-full border border-[var(--line-strong)] bg-white px-5 py-2 text-sm font-semibold"
        >
          Ver certificado
        </Link>
      </div>
    </section>
  );
}
