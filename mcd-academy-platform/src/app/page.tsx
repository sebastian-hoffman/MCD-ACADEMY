import Link from "next/link";
import { academyModules, thematicAreas } from "@/lib/content";

const AREA_ICONS: Record<string, string> = {
  "area-1": "rocket_launch",
  "area-2": "psychology",
  "area-3": "account_balance_wallet",
  "area-4": "public",
  "area-5": "analytics",
};

export default function Home() {
  const mostViewed = academyModules
    .flatMap((module) =>
      module.lessons.map((lesson, index) => ({
        ...lesson,
        moduleTitle: module.title,
        moduleSlug: module.slug,
        views: 1200 - index * 110,
      })),
    )
    .slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[680px] items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoGhmidjdo7wlHOjXF0KdBz8_ENEwUEAVl6BigU4sSQTEyVkO1PN82nrpxpwNvB8aNhlvqR2bbavH0KKi6WCuLd9sNaOWf4eAKtnihBB0FaqZd6I3_aq8nRZiK2l3qet1D-wi1F8rgArWdcDrzeqKdNHjAV-tc1yQjOqHc888sPu-R0K_VgHvckeUSEEgUOdYZq1nqysYrRdLbmmv7KlnDe94kmJtfU1ffulJZG0diCvEkh2pxeEacVZz9RnuZzeJvp08oNCGpkZS5"
            alt="Trading dashboard"
            className="h-full w-full object-cover brightness-50 grayscale-[15%]"
          />
          <div className="absolute inset-0" style={{background:"linear-gradient(to right, #031427 35%, rgba(3,20,39,0.15) 100%)"}} />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 md:px-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--secondary)]">My Crypto Dreams</p>
            <h1 className="mb-4 text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl" style={{fontFamily:"var(--font-display)"}}>
              Entender primero.<br />
              <span className="text-[var(--on-surface-variant)]">Invertir mejor después.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-[var(--on-surface-variant)]">
              MCD Academy te acompaña con recorridos simples, datos claros y videos cortos para decidir con tranquilidad.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/academia"
                className="group flex items-center gap-2 rounded-lg bg-[var(--secondary)] px-8 py-4 text-sm font-bold text-white transition-all hover:shadow-[0_0_24px_rgba(247,144,31,0.5)]"
              >
                Comenzar ahora
                <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
              <Link
                href="/suscripcion"
                className="rounded-lg border-2 border-[var(--secondary)] px-8 py-4 text-sm font-bold text-[var(--secondary)] transition-all hover:bg-[rgba(247,144,31,0.1)]"
              >
                Ver planes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas temáticas */}
      <section className="mx-auto max-w-screen-2xl px-5 py-16 md:px-16">
        <div className="mb-10 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold text-white" style={{fontFamily:"var(--font-display)"}}>Áreas Temáticas</h2>
          <div className="mt-3 h-1 w-20 rounded-full bg-[var(--secondary)]" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {thematicAreas.map((area) => (
            <Link
              key={area.id}
              href={`/academia#${area.id}`}
              className="glass-card group cursor-pointer rounded-xl p-6 transition-all"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-[rgba(247,144,31,0.1)]">
                <span className="material-symbols-outlined text-3xl text-[var(--secondary)]">
                  {AREA_ICONS[area.id] ?? "school"}
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold leading-tight text-white" style={{fontFamily:"var(--font-display)"}}>
                {area.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--on-surface-variant)]">{area.objective}</p>
              <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-[var(--secondary)]">
                Explorar <span className="material-symbols-outlined text-sm">chevron_right</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Más vistos */}
      <section id="mas-vistos" className="bg-[var(--surface-container-lowest)] py-16">
        <div className="mx-auto max-w-screen-2xl px-5 md:px-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white" style={{fontFamily:"var(--font-display)"}}>Videos más vistos</h2>
              <p className="mt-1 text-[var(--on-surface-variant)]">Contenido destacado por nuestra comunidad.</p>
            </div>
            <Link href="/academia" className="hidden items-center gap-2 text-sm font-semibold text-[var(--secondary)] md:flex">
              Ver todo <span className="material-symbols-outlined text-base">grid_view</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mostViewed.map((item) => (
              <Link
                key={item.id}
                href={`/academia/${item.moduleSlug}/${item.slug}`}
                className="group flex flex-col gap-3"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/5">
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="h-full w-full bg-[var(--surface-container)]" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="material-symbols-outlined text-5xl text-white" style={{fontVariationSettings:"'FILL' 1"}}>play_circle</span>
                  </div>
                  <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-[11px] font-mono text-white">
                    {item.duration} min
                  </div>
                </div>
                <div>
                  <h4 className="line-clamp-1 font-bold text-[var(--on-surface)] transition-colors group-hover:text-[var(--secondary)]">
                    {item.title}
                  </h4>
                  <div className="mt-1 flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
                    <span>{item.moduleTitle}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--outline-variant)]" />
                    <span>{item.views.toLocaleString("es-AR")} vistas</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section className="mx-auto max-w-screen-2xl px-5 py-16 md:px-16">
        <div className="glass-card relative overflow-hidden rounded-2xl p-12 text-center">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[var(--secondary-glow)] blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--secondary-glow)] blur-[80px]" />
          <h2 className="relative z-10 text-3xl font-bold text-white md:text-4xl" style={{fontFamily:"var(--font-display)"}}>
            ¿Listo para transformar tu relación con el dinero?
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-xl text-lg text-[var(--on-surface-variant)]">
            Únete a la comunidad MCD y aprende a invertir con calma y convicción.
          </p>
          <div className="relative z-10 mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="rounded-lg bg-[var(--secondary)] px-10 py-4 font-bold text-white transition-transform hover:scale-95"
            >
              Crear cuenta gratis
            </Link>
            <Link
              href="/academia"
              className="rounded-lg border border-white/20 px-10 py-4 font-semibold text-[var(--on-surface-variant)] transition-colors hover:border-white/40 hover:text-white"
            >
              Explorar cursos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
