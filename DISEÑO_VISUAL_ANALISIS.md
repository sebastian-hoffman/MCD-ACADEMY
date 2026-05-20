# Análisis de Diseño Visual: MCD Academy vs MyCryptoDreams Branding

**Fecha:** 19 de mayo de 2026  
**Estado:** Propuesta de cambios (sin implementar)

---

## 1. ANÁLISIS ACTUAL vs TARGET

### 1.1 PALETA ACTUAL (MCD Academy)
```css
--paper: #f2efe6              /* Beige claro - FONDO PRINCIPAL */
--paper-deep: #e6e0cf        /* Beige medio */
--bg-header: #f7f3e8         /* Beige más claro */
--ink-strong: #13233a        /* Azul marino oscuro - TEXTO */
--ink-soft: #4d5b6f          /* Gris-azul - TEXTO SECUNDARIO */
--line: #d8d0be              /* Beige gris - BORDES */
--line-strong: #a59a86       /* Beige gris oscuro */
--cta: #0468bf               /* Azul fuerte - BOTONES/LINKS */
--accent: #c77700            /* Naranja terra - ÉNFASIS */
--shadow: rgba(19, 35, 58, 0.15)
```

**Características:**
- Mucho énfasis en beige/tonos neutros
- Minimalista, tranquilo, premium
- Buena legibilidad
- Tal vez demasiado "suave" para una app de inversión

### 1.2 PALETA TARGET (MyCryptoDreams.com)
Basado en el análisis del sitio web:

```
Primario: Azul fuerte corporativo (#0468bf o similar)
  - Usado para CTAs grandes
  - Presente en hero sections
  - Botones principales

Secundario: Blanco/Off-white (#ffffff, #f9f9f9)
  - Tarjetas
  - Fondos
  - Espacios respiro

Acentos: Posiblemente verde/dorado o naranja
  - Para elementos destacados
  - Ícono de éxito

Neutral: Grises oscuros para texto (#1a1a1a, #4a4a4a)
  - Mayor contraste que el actual
```

**Diferencias clave:**
1. **MCD actual**: Demasiado beige, poco contraste
2. **MCD target**: Más azul marino dominante, blanco limpio, mayor contraste
3. **Vibrancia**: El sitio actual es muy "apagado" para una plataforma de inversión

---

## 2. TIPOGRAFÍA ACTUAL vs RECOMENDACIÓN

### 2.1 ACTUAL
- **Display:** `Space_Grotesk` (sans-serif moderno, geométrico)
- **Body:** `Lora` (serif, legible, premium)

**Análisis:** Combinación buena, pero:
- Lora es muy "editorial"
- Para una app de inversión, tal vez necesitemos algo más neutral

### 2.2 RECOMENDACIÓN
```javascript
// Opción 1: Mantener pero optimizar
- Display: Space_Grotesk ✓ (mantener - es fuerte)
- Body: Inter o Work Sans (más neutral, mejor para UI/datos)

// Opción 2: Más premium/fintech
- Display: Montserrat o Poppins (corporativo, profesional)
- Body: Open Sans (limpio, legible, fintech-friendly)

// Opción 3: Bold & Data-driven (recomendado)
- Display: Space_Grotesk ✓ (mantener)
- Body: IBM Plex Sans o Roboto (data-first, números claros)
```

**Recomendación:** Cambiar Body a **IBM Plex Sans** (sensación más "datos" y menos "editorial")

---

## 3. ANÁLISIS POR COMPONENTES

### 3.1 HERO SECTION (Home Page)
**Actual:**
- Grid col 1.2fr / 1fr
- Texto grand (h1: 5xl/6xl)
- Accent en naranja (#c77700)
- Card blanca con shadow en side

**Target MCD branding:**
- Debe enfatizar "especialistas en Bitcoin"
- Mayor dominancia de azul (#0468bf)
- Más contraste visual
- Posible: agregar gradiente azul sutil

### 3.2 TARJETAS DE LECCIONES
**Actual:**
- Border beige (#d8d0be)
- Fondo blanco
- Padding uniforme
- Badge en esquina

**Target:**
- Border más oscuro o azul muy pálido
- Hover state con fondo azul subtle
- Mejor jerarquía visual
- Indicador visual de "locked" vs "open"

### 3.3 HEADER
**Actual:**
- Fondo beige (#f7f3e8) con backdrop blur
- Logo en texto
- Nav links en gris suave

**Target:**
- Fondo blanco o azul marino oscuro
- Logo con ícono/marca
- Nav links con mejor contraste
- Botón Login en azul fuerte (#0468bf) ✓ (ya correcto)

### 3.4 BADGES & LABELS
**Actual:**
- Accent naranja para taglines
- Uppercase + tracking amplio

**Target:**
- Mantener estructura
- Pero más énfasis en azul para "privado/públic"
- Mejor diferenciación visual

---

## 4. TOP 5 CAMBIOS DE MÁXIMO IMPACTO

### PRIORIDAD 1️⃣: Aumentar contraste de fondo (Impacto: ALTO)

**Problema:** `--paper: #f2efe6` es muy suave, casi invisible.

**Solución:**
```css
/* ANTES */
--paper: #f2efe6;              /* Beige muy claro */
--bg-header: #f7f3e8;
--line: #d8d0be;

/* DESPUÉS */
--paper: #fafaf9;              /* Off-white limpio, neutral */
--paper-deep: #f3f3f2;         /* Muy sutil diferencia */
--bg-header: #ffffff;          /* Blanco puro para header */
--line: #e5e7eb;               /* Gris neutral (not beige) */
--line-strong: #d1d5db;        /* Gris más visible */
```

**Impacto:** Inmediato. El sitio se verá más limpio, profesional, "fintech".

**Código CSS:**
```css
:root {
  --paper: #fafaf9;
  --paper-deep: #f3f3f2;
  --bg-header: #ffffff;
  --line: #e5e7eb;
  --line-strong: #d1d5db;
  /* resto igual */
}

body {
  margin: 0;
  background: var(--paper);  /* Simplificar - quitar gradients */
  color: var(--ink-strong);
}
```

---

### PRIORIDAD 2️⃣: Reintroducir azul marino como color secundario (Impacto: MUY ALTO)

**Problema:** Solo hay 1 azul (`--cta`), todo lo demás es gris/beige.

**Solución:** Agregar azul marino oscuro para fondos y acentos estratégicos.
```css
:root {
  /* Colores existentes */
  --cta: #0468bf;               /* Azul fuerte CTA ✓ */
  --accent: #c77700;            /* Naranja ✓ */
  
  /* NUEVOS */
  --primary-dark: #003d8f;      /* Azul marino (más oscuro que --cta) */
  --primary-light: #e3f2fd;     /* Azul muy claro (para fondos) */
  --success: #10b981;           /* Verde (nuevas inversiones/logros) */
  --warning: #f59e0b;           /* Ámbar (mantener cuidado) */
}
```

**Donde aplicar:**
- Header background (test): `--primary-dark`
- Hero section accent: Combinar `--cta` + `--primary-dark`
- Success states (certificados, metas alcanzadas): `--success`
- Tarjetas destacadas: Hover con fondo `--primary-light`

**Código ejemplo (Hero):**
```tsx
// ANTES (en page.tsx)
<h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] 
  text-[var(--ink-strong)]">
  Aprende Bitcoin con criterio.
  <span className="block text-[var(--accent)]">
    Construi patrimonio con metodo.
  </span>
</h1>

// DESPUÉS
<h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] 
  text-[var(--ink-strong)]">
  Aprende Bitcoin con criterio.
  <span className="block bg-gradient-to-r from-[var(--primary-dark)] 
    to-[var(--cta)] bg-clip-text text-transparent">
    Construi patrimonio con metodo.
  </span>
</h1>
```

---

### PRIORIDAD 3️⃣: Cambiar tipografía Body a IBM Plex Sans (Impacto: ALTO)

**Problema:** `Lora` (serif) es muy editorial, no data-first.

**Solución:** Cambiar a `IBM Plex Sans` para sensación más técnica/fintech.

**Código en layout.tsx:**
```tsx
// ANTES
import { Lora, Space_Grotesk } from "next/font/google";

const body = Lora({
  variable: "--font-body",
  subsets: ["latin"],
});

// DESPUÉS
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";

const body = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  subsets: ["latin"],
});
```

**Impacto visual:** Los números (horas de videos, cifras de Bitcoin) se verán más confiables y claros.

---

### PRIORIDAD 4️⃣: Rediseñar tarjetas con indicadores visuales más fuertes (Impacto: MEDIO)

**Problema:** Las tarjetas de lecciones son planas, poco diferenciación entre "locked" y "open".

**Solución:** Agregar gradientes sutiles, bordes de color, iconografía.

**Componente propuesto: `lesson-card.tsx`**
```tsx
// Nuevo componente propuesto
type LessonCardProps = {
  title: string;
  duration: string;
  summary: string;
  locked: boolean;
  href?: string;
};

export function LessonCard({ 
  title, 
  duration, 
  summary, 
  locked, 
  href 
}: LessonCardProps) {
  return (
    <li className={`
      rounded-xl border-2 p-4 transition-all
      ${locked 
        ? "border-[var(--line)] bg-[var(--paper)] opacity-75" 
        : "border-[var(--primary-light)] bg-white hover:border-[var(--cta)] hover:shadow-md"
      }
    `}>
      {/* Indicador visual */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-sm font-semibold text-[var(--ink-strong)]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-soft)]">
            ⏱ {duration} min
          </p>
        </div>
        {locked && (
          <span className="text-lg">🔒</span>
        )}
      </div>
      
      <p className="mt-2 text-sm text-[var(--ink-soft)]">{summary}</p>
      
      <a
        href={href}
        className={`
          mt-3 inline-block text-sm font-semibold
          ${locked 
            ? "text-[var(--accent)]" 
            : "text-[var(--cta)] hover:text-[var(--primary-dark)]"
          }
        `}
      >
        {locked ? "Desbloquear" : "Ver leccion →"}
      </a>
    </li>
  );
}
```

---

### PRIORIDAD 5️⃣: Agregar componente "Data Highlight" para Power Law, Ciclos (Impacto: MEDIO)

**Problema:** Falta un componente para mostrar datos/modelos matemáticos.

**Solución:** Crear componente reutilizable para "número + contexto + gráfico".

**Componente propuesto: `data-card.tsx`**
```tsx
type DataCardProps = {
  value: string;
  label: string;
  description: string;
  icon?: string;
  variant?: "neutral" | "success" | "warning";
};

export function DataCard({
  value,
  label,
  description,
  icon = "📊",
  variant = "neutral",
}: DataCardProps) {
  const bgColor = {
    neutral: "bg-[var(--paper)]",
    success: "bg-green-50",
    warning: "bg-amber-50",
  }[variant];

  const borderColor = {
    neutral: "border-[var(--line)]",
    success: "border-[var(--success)]",
    warning: "border-[var(--warning)]",
  }[variant];

  return (
    <article className={`
      rounded-2xl border-2 p-6 
      ${bgColor} ${borderColor} transition-all hover:shadow-md
    `}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-bold text-[var(--primary-dark)]">
            {value}
          </p>
          <p className="mt-2 text-sm font-semibold text-[var(--ink-strong)]">
            {label}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {description}
          </p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </article>
  );
}
```

**Uso:**
```tsx
<div className="grid gap-4 md:grid-cols-3">
  <DataCard
    value="Power Law"
    label="Modelo predictivo"
    description="Patrones históricos de Bitcoin"
    icon="📈"
    variant="neutral"
  />
  <DataCard
    value="4 Ciclos"
    label="Fases del mercado"
    description="Acumulación, Alcista, Distribución, Bajista"
    icon="🔄"
    variant="neutral"
  />
  <DataCard
    value="30-60"
    label="Rango de edad"
    description="Perfil de usuario objetivo"
    icon="👤"
    variant="success"
  />
</div>
```

---

## 5. ARCHIVO CSS ACTUALIZADO (Tailwind Tokens)

**Ubicación:** `src/app/globals.css`

```css
@import "tailwindcss";

:root {
  /* PRIMARIOS - Neutral/Base */
  --paper: #fafaf9;              /* Fondo principal: white-off neutral */
  --paper-deep: #f3f3f2;         /* Fondo secundario: gris muy claro */
  --bg-header: #ffffff;          /* Header blanco puro */

  /* TEXTO */
  --ink-strong: #0f172a;         /* Azul-casi-negro para texto principal */
  --ink-soft: #475569;           /* Gris-azul para secundario */
  
  /* BORDES & LÍNEAS */
  --line: #e2e8f0;               /* Gris neutral para bordes */
  --line-strong: #cbd5e1;        /* Gris más visible */

  /* ACCIONES & ÉNFASIS */
  --cta: #0468bf;                /* Azul fuerte CTA (MANTENER) */
  --primary-dark: #003d8f;       /* Azul marino oscuro (NUEVO) */
  --primary-light: #e3f2fd;      /* Azul muy claro fondo (NUEVO) */
  
  /* ACENTOS FUNCIONALES */
  --accent: #c77700;             /* Naranja terra (MANTENER) */
  --success: #10b981;            /* Verde para éxito/logros (NUEVO) */
  --warning: #f59e0b;            /* Ámbar para advertencia (NUEVO) */
  --error: #ef4444;              /* Rojo para errores (NUEVO) */

  /* SHADOWS */
  --shadow: rgba(15, 23, 42, 0.1);      /* Más oscuro, más visible */
  --shadow-sm: rgba(15, 23, 42, 0.05);
  --shadow-lg: rgba(15, 23, 42, 0.15);
}

@theme inline {
  --color-background: var(--paper);
  --color-foreground: var(--ink-strong);
  --font-sans: var(--font-body);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--paper);       /* Simplificado: sin gradients */
  color: var(--ink-strong);
  font-family: var(--font-body), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.font-display {
  font-family: var(--font-display), "Trebuchet MS", sans-serif;
}

/* UTILITY CLASSES para nuevos componentes */

.card-base {
  @apply rounded-lg border border-[var(--line)] 
    bg-white p-4 transition-all duration-200
    shadow-[0_1px_3px_var(--shadow-sm)];
}

.card-hover {
  @apply hover:border-[var(--cta)] hover:shadow-[0_4px_12px_var(--shadow)];
}

.button-primary {
  @apply rounded-full bg-[var(--cta)] px-6 py-3 
    text-sm font-semibold text-white 
    transition-all duration-200
    hover:bg-[var(--primary-dark)] 
    active:scale-95;
}

.button-secondary {
  @apply rounded-full border-2 border-[var(--line-strong)] 
    bg-white px-6 py-3 
    text-sm font-semibold text-[var(--ink-strong)]
    transition-all duration-200
    hover:border-[var(--cta)] hover:text-[var(--cta)];
}

.text-label {
  @apply text-xs font-semibold uppercase tracking-[0.12em];
}

.gradient-accent {
  @apply bg-gradient-to-r from-[var(--primary-dark)] 
    to-[var(--cta)] bg-clip-text text-transparent;
}
```

---

## 6. RECOMENDACIONES DE COMPONENTES NUEVOS

### 6.1 Stats Component (Para mostrar números)
```tsx
export function StatsGrid({ stats }: { stats: { label: string; value: string; icon: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {stats.map(({ label, value, icon }) => (
        <div key={label} className="card-base card-hover">
          <div className="text-2xl">{icon}</div>
          <p className="mt-2 text-2xl font-bold text-[var(--primary-dark)]">{value}</p>
          <p className="text-sm text-[var(--ink-soft)]">{label}</p>
        </div>
      ))}
    </div>
  );
}
```

### 6.2 Feature Card (Para "Por qué MCD")
```tsx
type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  highlight?: boolean;
};

export function FeatureCard({ icon, title, description, highlight }: FeatureCardProps) {
  return (
    <article className={`
      card-base card-hover
      ${highlight ? "border-[var(--cta)] bg-[var(--primary-light)]" : ""}
    `}>
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink-strong)]">
        {title}
      </h3>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">{description}</p>
    </article>
  );
}
```

### 6.3 Timeline Component (Para "3 pasos")
```tsx
type TimelineItem = {
  step: number;
  title: string;
  description: string;
  icon: string;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="space-y-8">
      {items.map((item, idx) => (
        <div key={item.step} className="flex gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full 
              bg-[var(--primary-dark)] text-lg font-bold text-white">
              {item.step}
            </div>
            {idx < items.length - 1 && (
              <div className="h-12 w-1 bg-[var(--line-strong)]" />
            )}
          </div>
          <div className="flex-1 pt-2">
            <h3 className="font-display font-bold text-[var(--ink-strong)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

## 7. PLAN DE IMPLEMENTACIÓN (RECOMENDADO)

### Fase 1 - Color System (1-2 horas)
- [ ] Actualizar CSS variables en `globals.css` (Cambios 1 & 2)
- [ ] Cambiar tipografía en `layout.tsx` (Cambio 3)
- [ ] Testear en home page

### Fase 2 - Componentes Visuales (2-3 horas)
- [ ] Crear `lesson-card.tsx` (Cambio 4)
- [ ] Actualizar `academia/page.tsx` para usar nuevo card
- [ ] Testear en academia page

### Fase 3 - Nuevos Componentes (3-4 horas)
- [ ] Crear `data-card.tsx`, `stats-grid.tsx`, `feature-card.tsx`, `timeline.tsx`
- [ ] Integrar en home o nueva página de "modelos"

### Fase 4 - Polish (1-2 horas)
- [ ] Revisar header, buttons, links
- [ ] Agregar hover states
- [ ] Mobile responsiveness

**Total estimado:** 7-11 horas

---

## 8. CHECKLIST DE CAMBIOS ESPECÍFICOS

### Cambio #1: Fondos más neutros
- [ ] `--paper: #fafaf9` (era #f2efe6)
- [ ] `--paper-deep: #f3f3f2` (era #e6e0cf)
- [ ] `--line: #e2e8f0` (era #d8d0be)
- [ ] Remover gradients de body

### Cambio #2: Agregar azul marino + funcionales
- [ ] `--primary-dark: #003d8f`
- [ ] `--primary-light: #e3f2fd`
- [ ] `--success: #10b981`
- [ ] `--warning: #f59e0b`
- [ ] `--error: #ef4444`

### Cambio #3: Tipografía
- [ ] Cambiar `Lora` → `IBM Plex Sans` en `layout.tsx`
- [ ] Testear números (duraciones, valores)

### Cambio #4: Rediseño tarjetas
- [ ] Crear `lesson-card.tsx` con indicadores visuales
- [ ] Actualizar `academia/page.tsx` para usar nuevo componente
- [ ] Agregar hover states

### Cambio #5: Componentes de datos
- [ ] Crear `data-card.tsx` 
- [ ] Crear `stats-grid.tsx`
- [ ] Crear `feature-card.tsx`
- [ ] Crear `timeline.tsx`

---

## 9. REFERENCIAS VISUALES

### Colores finales propuestos (paleta completa)

```
Primarios:
  #fafaf9 - Off-white (fondo)
  #0468bf - Azul CTA (acciones)
  #003d8f - Azul marino (énfasis)

Secundarios:
  #ffffff - Blanco puro
  #0f172a - Casi negro (texto fuerte)
  #475569 - Gris-azul (texto suave)

Funcionales:
  #10b981 - Verde (éxito)
  #f59e0b - Ámbar (warning)
  #ef4444 - Rojo (error)
  #c77700 - Naranja (mantener para accents opcionales)
```

---

## 10. NOTAS FINALES

✅ **Fortalezas actuales:**
- Estructura HTML/TSX limpia y componentes reutilizables
- Tipografía `Space_Grotesk` para display es excelente
- Paleta actual es coherente, solo necesita ajustes

⚠️ **Áreas de mejora:**
- Demasiado beige, poco contraste
- Falta de jerarquía visual en datos/números
- Componentes de "bloqueo" no son claros
- Sin gradientes o elementos visuales que den "energía"

💡 **Alineamiento con MyCryptoDreams:**
- Mantener enfoque en "datos y transparencia"
- Más azul marino para sensación corporativa/profesional
- Agregar componentes para "Power Law", "ciclos", "3 pasos"
- Tipografía más neutra/técnica

---

**Documento preparado para revisión sin cambios implementados.**
