# SNIPPETS DE COMPONENTES NUEVOS - Listos para Implementar

> **NOTA:** Estos son snippets listos para copiar. Crear nuevos archivos en `src/components/`

---

## 1. Componente: `data-card.tsx`
**Ubicación:** `src/components/data-card.tsx`  
**Uso:** Mostrar números, Power Law, ciclos, estadísticas

```typescript
import React from "react";

type DataCardVariant = "neutral" | "success" | "warning" | "error";

type DataCardProps = {
  value: string | number;
  label: string;
  description: string;
  icon?: string;
  variant?: DataCardVariant;
  href?: string;
};

export function DataCard({
  value,
  label,
  description,
  icon = "📊",
  variant = "neutral",
  href,
}: DataCardProps) {
  const bgColorMap = {
    neutral: "bg-[var(--paper)]",
    success: "bg-[var(--success-light)]",
    warning: "bg-[var(--warning-light)]",
    error: "bg-[var(--error-light)]",
  };

  const borderColorMap = {
    neutral: "border-[var(--line)]",
    success: "border-[var(--success)]",
    warning: "border-[var(--warning)]",
    error: "border-[var(--error)]",
  };

  const textColorMap = {
    neutral: "text-[var(--primary-dark)]",
    success: "text-[var(--success)]",
    warning: "text-[var(--warning)]",
    error: "text-[var(--error)]",
  };

  const content = (
    <article
      className={`
        rounded-2xl border-2 p-6 
        ${bgColorMap[variant]} ${borderColorMap[variant]} 
        transition-all duration-200 hover:shadow-lg
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className={`text-3xl font-bold ${textColorMap[variant]}`}>
            {value}
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-[var(--ink-strong)]">
            {label}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {description}
          </p>
        </div>
        <span className="flex-shrink-0 text-4xl">{icon}</span>
      </div>
    </article>
  );

  if (href) {
    return (
      <a href={href} className="block hover:no-underline">
        {content}
      </a>
    );
  }

  return content;
}
```

**Uso:**
```tsx
<DataCard
  value="Power Law"
  label="Predictor histórico"
  description="Modelo que proyecta comportamiento de Bitcoin"
  icon="📈"
  variant="neutral"
/>

<DataCard
  value="4 Ciclos"
  label="Fases de mercado"
  description="Acumulación, Alcista, Distribución, Bajista"
  icon="🔄"
  variant="neutral"
/>

<DataCard
  value="99%"
  label="Precisión de datos"
  description="Sin especulación, basado en datos históricos"
  icon="✅"
  variant="success"
/>
```

---

## 2. Componente: `stats-grid.tsx`
**Ubicación:** `src/components/stats-grid.tsx`  
**Uso:** Grid de estadísticas clave

```typescript
import React from "react";

type StatItem = {
  label: string;
  value: string | number;
  icon: string;
  color?: "primary" | "success" | "warning";
};

type StatsGridProps = {
  stats: StatItem[];
  columns?: 2 | 3 | 4;
};

export function StatsGrid({ stats, columns = 4 }: StatsGridProps) {
  const gridColsMap = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  };

  const colorMap = {
    primary: "text-[var(--primary-dark)]",
    success: "text-[var(--success)]",
    warning: "text-[var(--warning)]",
  };

  return (
    <div className={`grid gap-4 grid-cols-1 ${gridColsMap[columns]}`}>
      {stats.map(({ label, value, icon, color = "primary" }) => (
        <div
          key={label}
          className={`
            rounded-lg border border-[var(--line)] 
            bg-white p-6 transition-all duration-200
            shadow-sm hover:shadow-md hover:border-[var(--cta)]
          `}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <p className={`text-2xl font-bold ${colorMap[color]}`}>
                {value}
              </p>
              <p className="mt-2 text-sm font-semibold text-[var(--ink-soft)]">
                {label}
              </p>
            </div>
            <span className="text-3xl flex-shrink-0">{icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
```

**Uso:**
```tsx
<StatsGrid
  stats={[
    {
      label: "Usuarios Activos",
      value: "2.3K",
      icon: "👥",
      color: "primary",
    },
    {
      label: "Bitcoin Simulado",
      value: "$4.2M",
      icon: "💰",
      color: "success",
    },
    {
      label: "Lecciones",
      value: "24",
      icon: "📚",
      color: "primary",
    },
    {
      label: "Certificados",
      value: "892",
      icon: "🏆",
      color: "success",
    },
  ]}
  columns={4}
/>
```

---

## 3. Componente: `feature-card.tsx`
**Ubicación:** `src/components/feature-card.tsx`  
**Uso:** Mostrar características principales (Por qué elegir MCD)

```typescript
import React from "react";

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  highlight?: boolean;
  badge?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  highlight = false,
  badge,
}: FeatureCardProps) {
  return (
    <article
      className={`
        rounded-3xl border-2 p-6 transition-all duration-200
        ${
          highlight
            ? "border-[var(--cta)] bg-[var(--primary-light)] shadow-md"
            : "border-[var(--line)] bg-white hover:border-[var(--cta)] hover:shadow-md"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-4xl">{icon}</div>
          <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-strong)]">
            {title}
          </h3>
          <p className="mt-3 text-sm text-[var(--ink-soft)] leading-relaxed">
            {description}
          </p>
        </div>
        {badge && (
          <span className="flex-shrink-0 rounded-full bg-[var(--cta)] px-3 py-1 text-xs font-bold text-white">
            {badge}
          </span>
        )}
      </div>
    </article>
  );
}
```

**Uso:**
```tsx
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  <FeatureCard
    icon="🎯"
    title="Especialistas en Bitcoin"
    description="La primera app exclusiva de compra de BTC con enfoque educativo y modelos matemáticos."
    highlight={true}
    badge="#1"
  />
  <FeatureCard
    icon="📊"
    title="Proyección y simulación"
    description="Modelos matemáticos como Power Law para proyectar comportamiento de Bitcoin."
  />
  <FeatureCard
    icon="🤝"
    title="Acompañamiento permanente"
    description="Educación financiera continua para tomar decisiones informadas."
  />
  <FeatureCard
    icon="🔒"
    title="Seguridad garantizada"
    description="Tus activos están seguros y podés retirar en el momento que quieras."
  />
  <FeatureCard
    icon="💡"
    title="Para cualquier perfil"
    description="No necesitás ser experto. Invertir desde cualquier cantidad."
  />
  <FeatureCard
    icon="📈"
    title="Datos, no especulación"
    description="Enfoque basado en patrones históricos y transparencia total."
  />
</div>
```

---

## 4. Componente: `timeline.tsx`
**Ubicación:** `src/components/timeline.tsx`  
**Uso:** Mostrar pasos (3 pasos para invertir, roadmap)

```typescript
import React from "react";

type TimelineItem = {
  step: number;
  title: string;
  description: string;
  icon: string;
  details?: string[];
};

type TimelineProps = {
  items: TimelineItem[];
  variant?: "vertical" | "horizontal";
};

export function Timeline({ items, variant = "vertical" }: TimelineProps) {
  if (variant === "horizontal") {
    return (
      <div className="flex flex-col md:flex-row gap-8 md:gap-4">
        {items.map((item, idx) => (
          <div key={item.step} className="flex-1">
            <div className="relative pb-8">
              {/* Step circle */}
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[var(--primary-dark)] text-white font-bold text-lg mx-auto mb-4">
                {item.step}
              </div>

              {/* Connector line (only on desktop, not on last item) */}
              {idx < items.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-1 bg-[var(--line-strong)]" />
              )}
            </div>

            {/* Content */}
            <div className="text-center">
              <h3 className="font-display font-bold text-[var(--ink-strong)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                {item.description}
              </p>
              {item.details && (
                <ul className="mt-3 space-y-1 text-xs text-[var(--ink-soft)]">
                  {item.details.map((detail) => (
                    <li key={detail}>✓ {detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {items.map((item, idx) => (
        <div key={item.step} className="flex gap-6">
          <div className="flex flex-col items-center gap-2">
            {/* Step circle */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-dark)] text-lg font-bold text-white">
              {item.step}
            </div>

            {/* Connector line (not on last item) */}
            {idx < items.length - 1 && (
              <div className="h-12 w-1 bg-[var(--line-strong)]" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pt-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--ink-strong)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="text-3xl flex-shrink-0">{item.icon}</span>
            </div>

            {/* Details list */}
            {item.details && (
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                {item.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="text-[var(--success)] mt-1">✓</span>
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
```

**Uso:**
```tsx
<Timeline
  items={[
    {
      step: 1,
      title: "Elegí el sueño",
      description: "Define tu objetivo financiero con un valor concreto.",
      icon: "🎯",
      details: [
        "Dale un nombre único",
        "Establece la cantidad objetivo",
        "Revisa ejemplos de otros usuarios",
      ],
    },
    {
      step: 2,
      title: "Proyectá tu inversión",
      description: "Simula distintos escenarios y compara rendimientos.",
      icon: "📊",
      details: [
        "Ingresa monto inicial",
        "Configura aportes periódicos",
        "Compara BTC vs inversiones tradicionales",
      ],
    },
    {
      step: 3,
      title: "Invertí en Bitcoin",
      description: "Ejecuta tu estrategia con seguridad y transparencia.",
      icon: "💰",
      details: [
        "Compra desde cualquier monto",
        "Retira cuando quieras",
        "Monitorea tu progreso en tiempo real",
      ],
    },
  ]}
  variant="horizontal"
/>
```

---

## 5. Componente: `lesson-card.tsx` (REFACTORIZADO)
**Ubicación:** `src/components/lesson-card.tsx`  
**Uso:** Tarjeta mejorada para lecciones con estado locked/unlocked

```typescript
import Link from "next/link";

type LessonCardProps = {
  title: string;
  duration: string;
  summary: string;
  locked: boolean;
  href?: string;
  unlockHref?: string;
};

export function LessonCard({
  title,
  duration,
  summary,
  locked,
  href = "#",
  unlockHref = "/suscripcion",
}: LessonCardProps) {
  const baseClasses =
    "rounded-xl border-2 p-4 transition-all duration-200 block";

  const lockedClasses = locked
    ? "border-[var(--line)] bg-[var(--paper)] opacity-75 cursor-not-allowed"
    : "border-[var(--primary-light)] bg-white hover:border-[var(--cta)] hover:shadow-md";

  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-sm font-semibold text-[var(--ink-strong)]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-soft)]">
            <span>⏱</span> {duration} min
          </p>
        </div>
        {locked && <span className="text-lg flex-shrink-0">🔒</span>}
      </div>

      <p className="mt-3 text-sm text-[var(--ink-soft)] line-clamp-2">
        {summary}
      </p>

      <a
        className={`
          mt-4 inline-block text-sm font-semibold 
          transition-colors duration-200
          ${
            locked
              ? "text-[var(--accent)] hover:text-[var(--accent)]/80"
              : "text-[var(--cta)] hover:text-[var(--primary-dark)]"
          }
        `}
        href={locked ? unlockHref : href}
      >
        {locked ? "Desbloquear con suscripción" : "Ver lección →"}
      </a>
    </>
  );

  return (
    <div className={`${baseClasses} ${lockedClasses}`}>
      {content}
    </div>
  );
}
```

**Uso en `academia/page.tsx`:**
```tsx
import { LessonCard } from "@/components/lesson-card";

// Reemplazar la sección de lecciones con:
<ul className="mt-5 grid gap-3 md:grid-cols-2">
  {module.lessons.map((lesson) => {
    const lessonLocked = lesson.audience === "private" && !session?.subscribed;
    const moduleLocked = module.audience === "private" && !session?.subscribed;

    return (
      <li key={lesson.id}>
        <LessonCard
          title={lesson.title}
          duration={lesson.duration}
          summary={lesson.summary}
          locked={lessonLocked || moduleLocked}
          href={`/academia/${module.slug}/${lesson.slug}`}
          unlockHref="/suscripcion"
        />
      </li>
    );
  })}
</ul>
```

---

## 6. Componente: `testimonial-card.tsx`
**Ubicación:** `src/components/testimonial-card.tsx`  
**Uso:** Mostrar testimonios de usuarios

```typescript
type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
  age: number;
  avatar?: string;
};

export function TestimonialCard({
  quote,
  author,
  role,
  age,
  avatar = "👤",
}: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border-2 border-[var(--line)] bg-white p-6 shadow-sm hover:shadow-md transition-all">
      {/* Quote */}
      <p className="text-lg text-[var(--ink-strong)] italic leading-relaxed">
        "{quote}"
      </p>

      {/* Author info */}
      <div className="mt-6 flex items-center gap-4">
        <div className="text-4xl">{avatar}</div>
        <div>
          <p className="font-display font-bold text-[var(--ink-strong)]">
            {author}
          </p>
          <p className="text-sm text-[var(--ink-soft)]">
            {age} AÑOS, {role.toUpperCase()}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="mt-4">
        <span className="text-lg">⭐⭐⭐⭐⭐</span>
      </div>
    </article>
  );
}
```

**Uso:**
```tsx
<div className="grid gap-6 md:grid-cols-3">
  <TestimonialCard
    quote="Siempre quise invertir en Bitcoin, pero cada plataforma me mareaba. Con MCD es clarísimo: solo Bitcoin con un modelo sólido."
    author="Martín R."
    role="Empresario"
    age={42}
    avatar="👨‍💼"
  />
  {/* más testimonios... */}
</div>
```

---

## INTEGRACIÓN EN HOME PAGE

**Ubicación:** `src/app/page.tsx`

```tsx
import Link from "next/link";
import { DataCard } from "@/components/data-card";
import { StatsGrid } from "@/components/stats-grid";
import { FeatureCard } from "@/components/feature-card";
import { Timeline } from "@/components/timeline";

export default function Home() {
  return (
    <>
      {/* Hero Section (existente, actualizado con gradiente) */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_1fr] md:px-6 md:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            My Crypto Dreams
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] text-[var(--ink-strong)] md:text-6xl">
            Aprende Bitcoin con criterio.
            <span className="block gradient-accent">
              Construi patrimonio con metodo.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            MCD Academy es el espacio educativo donde tomas decisiones informadas,
            evitas errores emocionales y avanzas con estrategia de largo plazo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/academia" className="button-primary">
              Explorar Academy
            </Link>
            <Link href="/login" className="button-secondary">
              Ingresar y comenzar
            </Link>
          </div>
        </div>

        {/* Sidebar card */}
        <aside className="card-large">
          <h2 className="font-display text-2xl text-[var(--ink-strong)]">
            Que incluye el MVP
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-[var(--ink-soft)]">
            <li>✓ Videos cortos por módulos con rutas recomendadas</li>
            <li>✓ Contenido mixto: público y privado por suscripción</li>
            <li>✓ Dashboard de avance y desbloqueo de certificado</li>
            <li>✓ Panel admin para cargar nuevas lecciones</li>
            <li>✓ Recordatorios por email y checkout preparado</li>
          </ul>
        </aside>
      </section>

      {/* Modelos Matemáticos Section */}
      <section className="section-base border-t border-[var(--line)]">
        <h2 className="font-display text-3xl text-[var(--ink-strong)]">
          Modelos Matemáticos detrás de MCD
        </h2>
        <p className="mt-3 max-w-3xl text-[var(--ink-soft)]">
          Utilizamos patrones históricos de Bitcoin para proyectar el futuro
          de forma estructurada y no especulativa.
        </p>

        <div className="grid-features mt-8">
          <DataCard
            value="Power Law"
            label="Predictor histórico"
            description="Proyecta el comportamiento de Bitcoin basándose en patrones históricos desde 2011."
            icon="📈"
          />
          <DataCard
            value="4 Ciclos"
            label="Fases del mercado"
            description="Identifica acumulación, fase alcista, distribución y bajista para aprovechar oportunidades."
            icon="🔄"
          />
          <DataCard
            value="Datos"
            label="No especulación"
            description="Enfoque 100% basado en información verificable y transparencia total."
            icon="✅"
            variant="success"
          />
        </div>
      </section>

      {/* 3 Pasos Section */}
      <section className="section-base border-t border-[var(--line)]">
        <h2 className="font-display text-3xl text-[var(--ink-strong)]">
          Entrá al mundo del Bitcoin en 3 pasos
        </h2>

        <div className="mt-12">
          <Timeline
            items={[
              {
                step: 1,
                title: "Elegí el sueño",
                description: "Define tu objetivo financiero con un valor concreto y personal.",
                icon: "🎯",
              },
              {
                step: 2,
                title: "Proyectá tu inversión",
                description: "Simula escenarios y compara Bitcoin con otras inversiones.",
                icon: "📊",
              },
              {
                step: 3,
                title: "Invertí en Bitcoin",
                description: "Ejecuta tu estrategia con seguridad y retira cuando quieras.",
                icon: "💰",
              },
            ]}
            variant="horizontal"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="section-base border-t border-[var(--line)]">
        <h2 className="font-display text-3xl text-[var(--ink-strong)]">
          Por qué elegir MyCryptoDreams Academy
        </h2>

        <div className="grid-features mt-8">
          <FeatureCard
            icon="🎯"
            title="Especialistas en Bitcoin"
            description="La primera app exclusiva enfocada en compra de BTC con educación de calidad."
            highlight
            badge="#1"
          />
          <FeatureCard
            icon="📊"
            title="Proyección y simulación"
            description="Modelos matemáticos para proyectar tu inversión en el largo plazo."
          />
          <FeatureCard
            icon="🤝"
            title="Acompañamiento permanente"
            description="Educación financiera continua para tomar decisiones informadas."
          />
          <FeatureCard
            icon="🔒"
            title="Seguridad garantizada"
            description="Tus activos están seguros y podés retirar en el momento que quieras."
          />
          <FeatureCard
            icon="💡"
            title="Para cualquier perfil"
            description="No necesitás ser experto. Invertir desde cualquier cantidad."
          />
          <FeatureCard
            icon="📈"
            title="Datos, no especulación"
            description="Enfoque basado en patrones históricos y transparencia total."
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-base border-t border-[var(--line)]">
        <h2 className="font-display text-3xl text-[var(--ink-strong)]">
          Números que hablan
        </h2>

        <div className="mt-8">
          <StatsGrid
            stats={[
              {
                label: "Usuarios Activos",
                value: "2.3K",
                icon: "👥",
                color: "primary",
              },
              {
                label: "BTC Simulados",
                value: "$4.2M",
                icon: "💰",
                color: "success",
              },
              {
                label: "Lecciones",
                value: "24+",
                icon: "📚",
                color: "primary",
              },
              {
                label: "Certificados",
                value: "892",
                icon: "🏆",
                color: "success",
              },
            ]}
            columns={4}
          />
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-base text-center border-t border-[var(--line)]">
        <h2 className="font-display text-3xl text-[var(--ink-strong)]">
          ¿Estás listo para construir tu futuro financiero?
        </h2>
        <p className="mt-3 text-[var(--ink-soft)]">
          Comienza hoy mismo con MCD Academy. No es necesario ser experto.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/academia" className="button-primary">
            Comienza ahora
          </Link>
          <Link href="/suscripcion" className="button-secondary">
            Ver planes
          </Link>
        </div>
      </section>
    </>
  );
}
```

---

**Todos estos componentes están listos para copiar y pegar. Solo asegúrate de que los CSS variables estén disponibles en `globals.css`.**
