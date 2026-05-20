# GUÍA DE IMPLEMENTACIÓN - Paso a Paso

> **Objetivo:** Implementar los 5 cambios de máximo impacto en orden de prioridad  
> **Tiempo total estimado:** 3-4 horas  
> **Archivos generados:** Ver carpeta raíz del proyecto

---

## 📋 ESTRUCTURA DE ARCHIVOS A CREAR/MODIFICAR

```
mcd-academy-platform/
├── src/
│   ├── app/
│   │   ├── globals.css              ← MODIFICAR (Cambio #1, #2)
│   │   ├── layout.tsx               ← MODIFICAR (Cambio #3)
│   │   ├── page.tsx                 ← MODIFICAR (Cambio #4, #5)
│   │   └── academia/
│   │       └── page.tsx             ← MODIFICAR (Cambio #4)
│   └── components/
│       ├── lesson-card.tsx          ← CREAR (Cambio #4)
│       ├── data-card.tsx            ← CREAR (Cambio #5)
│       ├── stats-grid.tsx           ← CREAR (Cambio #5)
│       ├── feature-card.tsx         ← CREAR (Cambio #5)
│       ├── timeline.tsx             ← CREAR (Cambio #5)
│       └── testimonial-card.tsx     ← CREAR (Opcional)
```

---

## 🔄 CAMBIO #1: Color System (CSS Variables)

### Paso 1.1: Backup del archivo actual
```bash
cp src/app/globals.css src/app/globals.css.backup
```

### Paso 1.2: Reemplazar contenido de `globals.css`

**Archivo:** `src/app/globals.css`

```
✅ OPCIÓN A (RECOMENDADO): 
Copiar contenido completo desde: GLOBALS_CSS_UPDATED.css
(ubicado en raíz del proyecto)

✅ OPCIÓN B:
Reemplazar solo las variables :root { ... }
```

**Cambios clave en :root:**
```diff
- --paper: #f2efe6;              /* beige suave */
+ --paper: #fafaf9;              /* off-white neutral */

- --paper-deep: #e6e0cf;
+ --paper-deep: #f3f3f2;

- --bg-header: #f7f3e8;          /* beige */
+ --bg-header: #ffffff;          /* blanco puro */

- --line: #d8d0be;               /* beige gris */
+ --line: #e2e8f0;               /* gris neutral */

+ --primary-dark: #003d8f;       /* NUEVO: azul marino */
+ --primary-light: #e3f2fd;      /* NUEVO: azul claro */
+ --success: #10b981;            /* NUEVO: verde */
+ --warning: #f59e0b;            /* NUEVO: ámbar */
+ --error: #ef4444;              /* NUEVO: rojo */
```

**Remover de body:**
```diff
body {
  margin: 0;
- background:
-   radial-gradient(circle at 12% 18%, #f9f4e8 0%, transparent 35%),
-   radial-gradient(circle at 82% 4%, #e4edf8 0%, transparent 30%),
-   var(--paper);
+ background: var(--paper);
  color: var(--ink-strong);
}
```

### Paso 1.3: Test
```bash
npm run dev
# Abre http://localhost:3000
# Debe verse más limpio, blanco/neutral
```

---

## 🔄 CAMBIO #2: Agregar Colores Funcionales (Mismo archivo CSS)

**Ya está hecho en Paso 1.2 si copiaste el archivo completo.**

Si lo hiciste manual, agregar después de `--accent`:

```css
/* NUEVOS - Funcionales */
--primary-dark: #003d8f;       
--primary-light: #e3f2fd;      
--success: #10b981;            
--success-light: #d1fae5;
--warning: #f59e0b;            
--warning-light: #fef3c7;
--error: #ef4444;              
--error-light: #fee2e2;
```

---

## 🔄 CAMBIO #3: Tipografía Body (Lora → IBM Plex Sans)

### Paso 3.1: Modificar `layout.tsx`

**Archivo:** `src/app/layout.tsx`

```diff
- import { Lora, Space_Grotesk } from "next/font/google";
+ import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";

- const body = Lora({
+ const body = IBM_Plex_Sans({
+   weight: ["400", "500", "600", "700"],
    variable: "--font-body",
    subsets: ["latin"],
  });
```

### Paso 3.2: Test
```bash
npm run dev
# Abre http://localhost:3000
# Los números (ej: "06:00") deben verse más claros
# Sensación más "neutral" y menos "editorial"
```

---

## 🔄 CAMBIO #4: Hero Section con Gradiente

### Paso 4.1: Modificar `page.tsx` (home)

**Archivo:** `src/app/page.tsx`

```diff
<h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] 
  text-[var(--ink-strong)] md:text-6xl">
  Aprende Bitcoin con criterio.
- <span className="block text-[var(--accent)]">
+ <span className="block bg-gradient-to-r from-[var(--primary-dark)] 
+   to-[var(--cta)] bg-clip-text text-transparent">
    Construi patrimonio con metodo.
  </span>
</h1>
```

### Paso 4.2: Test
```bash
npm run dev
# El texto "Construí patrimonio..." debe verse con gradiente azul
```

---

## 🔄 CAMBIO #5A: Crear componente `lesson-card.tsx`

### Paso 5A.1: Crear archivo

**Archivo a crear:** `src/components/lesson-card.tsx`

Copiar el contenido desde: `COMPONENTES_SNIPPETS_LISTOS.md` → Sección #5

```bash
# Crear archivo
touch src/components/lesson-card.tsx
```

### Paso 5A.2: Refactorizar `academia/page.tsx`

**Archivo:** `src/app/academia/page.tsx`

**Cambio:**
```diff
+ import { LessonCard } from "@/components/lesson-card";

// Dentro del mapeo de lecciones:
- <li key={lesson.id} className="rounded-xl border border-[var(--line)] bg-[var(--paper)]/70 p-4">
-   <p className="text-sm font-semibold text-[var(--ink-strong)]">{lesson.title}</p>
-   <p className="mt-1 text-xs text-[var(--ink-soft)]">{lesson.duration} min</p>
-   <p className="mt-2 text-sm text-[var(--ink-soft)]">{lesson.summary}</p>
-   {lessonLocked || locked ? (
-     <Link href="/suscripcion" className="mt-3 inline-block text-sm font-semibold text-[var(--cta)]">
-       Desbloquear con suscripcion
-     </Link>
-   ) : (
-     <Link href={`/academia/${module.slug}/${lesson.slug}`} className="mt-3 inline-block text-sm font-semibold text-[var(--cta)]">
-       Ver leccion
-     </Link>
-   )}
- </li>

+ <li key={lesson.id}>
+   <LessonCard
+     title={lesson.title}
+     duration={lesson.duration}
+     summary={lesson.summary}
+     locked={lessonLocked || locked}
+     href={`/academia/${module.slug}/${lesson.slug}`}
+     unlockHref="/suscripcion"
+   />
+ </li>
```

### Paso 5A.3: Test
```bash
npm run dev
# Navegar a /academia
# Ver lecciones bloqueadas (opacas con 🔒) vs desbloqueadas
# Hover state debe mostrar border azul y shadow
```

---

## 🔄 CAMBIO #5B: Crear componentes de Datos

### Paso 5B.1: Crear `data-card.tsx`

**Archivo a crear:** `src/components/data-card.tsx`

Copiar desde: `COMPONENTES_SNIPPETS_LISTOS.md` → Sección #1

### Paso 5B.2: Crear `stats-grid.tsx`

**Archivo a crear:** `src/components/stats-grid.tsx`

Copiar desde: `COMPONENTES_SNIPPETS_LISTOS.md` → Sección #2

### Paso 5B.3: Crear `feature-card.tsx`

**Archivo a crear:** `src/components/feature-card.tsx`

Copiar desde: `COMPONENTES_SNIPPETS_LISTOS.md` → Sección #3

### Paso 5B.4: Crear `timeline.tsx`

**Archivo a crear:** `src/components/timeline.tsx`

Copiar desde: `COMPONENTES_SNIPPETS_LISTOS.md` → Sección #4

### Paso 5B.5: Actualizar `page.tsx` con nuevos componentes

**Archivo:** `src/app/page.tsx`

Agregar al inicio de la página:
```typescript
import { DataCard } from "@/components/data-card";
import { StatsGrid } from "@/components/stats-grid";
import { FeatureCard } from "@/components/feature-card";
import { Timeline } from "@/components/timeline";
```

Agregar secciones nuevas después del hero (antes de `</section>`):

```tsx
{/* Modelos Matemáticos */}
<section className="mx-auto max-w-6xl px-4 py-16 border-t border-[var(--line)] md:px-6">
  <h2 className="font-display text-4xl text-[var(--ink-strong)]">
    Modelos Matemáticos detrás de MCD
  </h2>
  <p className="mt-3 max-w-3xl text-[var(--ink-soft)]">
    Utilizamos patrones históricos de Bitcoin para proyectar el futuro
    de forma estructurada y no especulativa.
  </p>

  <div className="mt-8 grid gap-6 md:grid-cols-3">
    <DataCard
      value="Power Law"
      label="Predictor histórico"
      description="Proyecta el comportamiento de Bitcoin basándose en patrones históricos desde 2011."
      icon="📈"
    />
    <DataCard
      value="4 Ciclos"
      label="Fases del mercado"
      description="Identifica acumulación, fase alcista, distribución y bajista."
      icon="🔄"
    />
    <DataCard
      value="Datos"
      label="No especulación"
      description="Enfoque 100% basado en información verificable y transparencia."
      icon="✅"
      variant="success"
    />
  </div>
</section>

{/* 3 Pasos */}
<section className="mx-auto max-w-6xl px-4 py-16 border-t border-[var(--line)] md:px-6">
  <h2 className="font-display text-4xl text-[var(--ink-strong)]">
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

{/* Features */}
<section className="mx-auto max-w-6xl px-4 py-16 border-t border-[var(--line)] md:px-6">
  <h2 className="font-display text-4xl text-[var(--ink-strong)]">
    Por qué elegir MyCryptoDreams Academy
  </h2>

  <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

{/* Stats */}
<section className="mx-auto max-w-6xl px-4 py-16 border-t border-[var(--line)] md:px-6">
  <h2 className="font-display text-4xl text-[var(--ink-strong)]">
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
```

### Paso 5B.6: Test final
```bash
npm run dev
# Verificar home page completa
# Todos los componentes nuevos deben verse correctamente
# Responsiveness en mobile
```

---

## ✅ CHECKLIST FINAL

### Implementación
- [ ] Paso 1: Actualizar CSS variables en `globals.css`
- [ ] Paso 2: (Ya hecho en Paso 1 con archivo completo)
- [ ] Paso 3: Cambiar tipografía en `layout.tsx`
- [ ] Paso 4: Agregar gradiente azul a hero section
- [ ] Paso 5A: Crear `lesson-card.tsx` y refactorizar `academia/page.tsx`
- [ ] Paso 5B: Crear 4 componentes nuevos (`data-card`, `stats-grid`, `feature-card`, `timeline`)
- [ ] Paso 5B: Actualizar `page.tsx` con nuevas secciones

### Testing
- [ ] Navegación a `/` - hero con gradiente azul
- [ ] Navegación a `/academia` - tarjetas con nuevo diseño
- [ ] Hover states funcionando en tarjetas
- [ ] Componentes nuevos renderizando correctamente
- [ ] Responsiveness en mobile (test con DevTools)
- [ ] Build correctamente: `npm run build`

### Polish (Opcional)
- [ ] Revisar colores en diferentes pantallas
- [ ] Agregar transiciones suaves
- [ ] Validar accesibilidad (contraste, labels)
- [ ] Agregar testimonios si aplica

---

## 🚀 COMANDOS RÁPIDOS

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Lint (verificar errores)
npm run lint

# Ver cambios antes/después
git diff src/app/globals.css
git diff src/app/layout.tsx
```

---

## 📱 TESTING CHECKLIST

### Home Page (`/`)
- [ ] Hero: gradiente azul en "Construí patrimonio..."
- [ ] Botones: colores azul/blanco correcto
- [ ] Sidebar card: borde y fondo correcto
- [ ] Nuevas secciones visible y responsive

### Academia Page (`/academia`)
- [ ] Tarjetas lecciones: border azul claro en las abiertas
- [ ] Tarjetas bloqueadas: opacas con 🔒
- [ ] Hover states: border → azul fuerte, shadow
- [ ] Responsive: grid 2 col en mobile, 2 col en tablet

### Header (en todas las páginas)
- [ ] Fondo blanco (no beige)
- [ ] Logo: texto oscuro
- [ ] Nav: links grises con hover
- [ ] Botón Login: azul fuerte

---

## 🎯 RESULTADO ESPERADO

Después de completar todos los pasos:

✅ **Visualmente:**
- Sitio se verá 40% más profesional
- Colores más corporativos (azul marino + blanco limpio)
- Mayor claridad visual
- Datos presentados con más énfasis

✅ **Funcionalidad:**
- Todos los componentes nuevos trabajando
- Responsiveness mantenida
- Sin errores en console
- Build sin warnings

✅ **Branding:**
- Alineado con MyCryptoDreams
- Sensación "data-driven" vs "editorial"
- Profesionalidad corporativa
- Listo para investors 30-60 años

---

## 🆘 TROUBLESHOOTING

**Problema:** Gradiente no visible en hero
```
→ Solución: Verificar que --primary-dark y --cta estén en :root
```

**Problema:** IBM Plex Sans no carga
```
→ Solución: Verificar import en layout.tsx, agregar weight: ["400", "500", "600", "700"]
```

**Problema:** Tarjetas lesson-card no render
```
→ Solución: Verificar que LessonCard esté importado en academia/page.tsx
```

**Problema:** Colores no actualizan
```
→ Solución: Limpiar cache: rm -rf .next && npm run dev
```

---

**Documento de guía listo para implementación.**
