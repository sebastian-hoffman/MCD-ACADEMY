"use client";

import { FormEvent, useState } from "react";

const plans = [
  {
    id: "academy-monthly",
    title: "MCD Academy Mensual",
    price: "USD 39 / mes",
    description: "Acceso completo a modulos privados + recordatorios y soporte de aprendizaje.",
  },
  {
    id: "academy-annual",
    title: "MCD Academy Anual",
    price: "USD 390 / ano",
    description: "Incluye acceso total, certificado anual y prioridad en contenidos nuevos.",
  },
];

export default function SuscripcionPage() {
  const [message, setMessage] = useState("");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function subscribe(event: FormEvent<HTMLFormElement>, planId: string) {
    event.preventDefault();
    setLoadingPlan(planId);
    setMessage("");

    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });

    const payload = (await response.json()) as { ok: boolean; message: string };
    setMessage(payload.message);
    setLoadingPlan(null);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-display text-4xl text-[var(--cta-dark)]">Suscripcion MCD Academy</h1>
      <p className="mt-3 max-w-3xl text-[var(--ink-soft)]">
        Esta version incluye flujo de checkout listo para integrar Stripe en produccion.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {plans.map((plan) => (
          <form
            key={plan.id}
            onSubmit={(event) => subscribe(event, plan.id)}
            className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm md:p-7"
          >
            <h2 className="font-display text-2xl">{plan.title}</h2>
            <p className="mt-2 text-lg font-semibold text-[var(--cta-dark)]">{plan.price}</p>
            <p className="mt-3 text-[var(--ink-soft)]">{plan.description}</p>
            <button
              disabled={loadingPlan === plan.id}
              className="mt-6 rounded-full bg-[var(--cta)] px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
              type="submit"
            >
              {loadingPlan === plan.id ? "Procesando..." : "Iniciar checkout"}
            </button>
          </form>
        ))}
      </div>

      {message ? (
        <p className="mt-6 rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink-soft)]">
          {message}
        </p>
      ) : null}
    </section>
  );
}
