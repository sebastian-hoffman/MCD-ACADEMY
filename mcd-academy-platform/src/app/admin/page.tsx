import { redirect } from "next/navigation";
import { AdminComposer } from "@/components/admin-composer";
import { getSession } from "@/lib/session";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?next=/admin");
  }

  if (session.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 md:px-6">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--accent)]">Panel administrador</p>
        <h1 className="mt-2 font-display text-3xl">Gestion de contenido Academy</h1>
        <p className="mt-3 text-[var(--ink-soft)]">
          En este MVP los borradores se guardan de forma local. El siguiente paso es conectarlo a
          base de datos para publicar en vivo.
        </p>
      </div>

      <AdminComposer />
    </section>
  );
}
