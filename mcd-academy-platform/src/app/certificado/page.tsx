import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function CertificadoPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?next=/certificado");
  }

  const today = new Date().toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <article className="rounded-3xl border border-[var(--line-strong)] bg-white p-8 shadow-xl shadow-[var(--shadow)]">
        <p className="text-center text-sm uppercase tracking-[0.18em] text-[var(--accent)]">MCD Academy</p>
        <h1 className="mt-4 text-center font-display text-4xl">Certificado de avance</h1>
        <p className="mt-8 text-center text-lg text-[var(--ink-soft)]">Se certifica que</p>
        <p className="mt-2 text-center font-display text-4xl text-[var(--ink-strong)]">{session.name}</p>
        <p className="mx-auto mt-6 max-w-2xl text-center text-[var(--ink-soft)]">
          completo el recorrido formativo inicial de MCD Academy en fundamentos, estrategia y
          construccion patrimonial con enfoque en Bitcoin de largo plazo.
        </p>
        <div className="mt-10 flex items-center justify-between">
          <p className="text-sm text-[var(--ink-soft)]">Fecha de emision: {today}</p>
          <p className="text-sm font-semibold text-[var(--ink-strong)]">Equipo MCD</p>
        </div>
      </article>
    </section>
  );
}
