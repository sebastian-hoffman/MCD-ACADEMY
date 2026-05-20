"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = params.get("next") || "/dashboard";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, next: nextPath }),
    });

    const payload = (await response.json()) as { ok: boolean; message?: string; redirectTo?: string };
    if (!payload.ok) {
      setError(payload.message || "No pudimos iniciar sesion.");
      setLoading(false);
      return;
    }

    router.push(payload.redirectTo || "/dashboard");
    router.refresh();
  }

  return (
    <section className="mx-auto grid max-w-4xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Acceso MCD Academy</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-[var(--cta-dark)]">Ingresa con tu cuenta</h1>
        <p className="mt-4 text-[var(--ink-soft)]">
          Para esta version MVP usamos login simplificado. Si tu email termina en @mcdadmin.com
          veras el panel admin automaticamente.
        </p>
      </div>

      <form onSubmit={onSubmit} className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm md:p-7">
        <label className="text-sm font-semibold text-[var(--ink-soft)]">Nombre</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
          placeholder="Tu nombre"
        />

        <label className="mt-5 block text-sm font-semibold text-[var(--ink-soft)]">Email</label>
        <input
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2"
          placeholder="vos@email.com"
        />

        {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

        <button
          disabled={loading}
          className="mt-6 w-full rounded-full bg-[var(--cta)] px-4 py-2 font-semibold text-white disabled:opacity-60"
          type="submit"
        >
          {loading ? "Ingresando..." : "Entrar a la Academy"}
        </button>
      </form>
    </section>
  );
}
