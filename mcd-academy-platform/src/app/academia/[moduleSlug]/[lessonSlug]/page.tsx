import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LessonCompleteToggle } from "@/components/lesson-complete-toggle";
import { getLesson } from "@/lib/content";
import { getSession } from "@/lib/session";

type LessonPageProps = {
  params: Promise<{
    moduleSlug: string;
    lessonSlug: string;
  }>;
};

export default async function LessonPage({ params }: LessonPageProps) {
  const { moduleSlug, lessonSlug } = await params;
  const result = getLesson(moduleSlug, lessonSlug);
  if (!result) {
    notFound();
  }

  const session = await getSession();
  if (result.lesson.audience === "private" && !session?.subscribed) {
    redirect("/suscripcion");
  }

  return (
    <section className="mx-auto max-w-5xl space-y-6 px-4 py-10 md:px-6">
      <Link href="/academia" className="text-sm font-semibold text-[var(--secondary)] hover:text-white">
        ← Volver a Academia
      </Link>

      {/* Header Card */}
      <article className="rounded-3xl border border-white/10 bg-[var(--surface-container)] p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-block rounded-full bg-[var(--secondary)]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
            {result.module.title}
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4" style={{fontFamily:"var(--font-display)"}}>
          {result.lesson.title}
        </h1>
        <p className="text-lg text-[var(--on-surface-variant)] max-w-3xl">
          {result.lesson.summary}
        </p>
      </article>

      {/* Video Embed */}
      <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[rgba(0,0,0,0.5)]">
        <div className="relative w-full bg-black" style={{paddingBottom:"56.25%"}}>
          <iframe
            title={result.lesson.title}
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${result.lesson.youtubeId}?modestbranding=1&rel=0&fs=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>

      {/* Actions & Info */}
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <LessonCompleteToggle lessonId={result.lesson.id} />
          <div className="text-sm">
            <p className="text-[var(--on-surface-variant)]">Duración del video</p>
            <p className="text-lg font-bold text-white">{result.lesson.duration} minutos</p>
          </div>
        </div>
        <Link
          href="/academia"
          className="rounded-lg bg-[var(--secondary)] px-6 py-3 font-semibold text-white transition-all hover:shadow-[0_0_20px_rgba(247,144,31,0.4)]"
        >
          Siguiente lección
        </Link>
      </div>

      {/* Description Section */}
      <article className="glass-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-white mb-4" style={{fontFamily:"var(--font-display)"}}>
          Sobre esta lección
        </h2>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--secondary)] mb-2">Módulo</p>
            <p className="text-white">{result.module.title}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--secondary)] mb-2">Nivel</p>
            <p className="text-white capitalize">{result.lesson.audience === "public" ? "Público" : "Premium"}</p>
          </div>
        </div>
      </article>
    </section>
  );
}
