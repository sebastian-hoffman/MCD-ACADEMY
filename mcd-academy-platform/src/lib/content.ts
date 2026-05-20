import { LearningTrack, Module, ThematicArea } from "@/lib/types";

export const thematicAreas: ThematicArea[] = [
  {
    id: "area-1",
    title: "Primeros pasos en Bitcoin",
    objective: "Bajar barreras de entrada y explicar conceptos base sin abrumar.",
    tone: "Simple, accesible y cero tecnicismo innecesario.",
    expectedFeeling: "No necesito ser experto para empezar.",
  },
  {
    id: "area-2",
    title: "Mentalidad de largo plazo",
    objective: "Ensenar a pensar como inversor y no como especulador.",
    tone: "Sereno, racional y con seguridad.",
    expectedFeeling: "No tengo que reaccionar a cada movimiento del mercado.",
  },
  {
    id: "area-3",
    title: "Educacion financiera y decisiones",
    objective: "Explicar que invertir no es apostar, es decidir con criterio.",
    tone: "Didactico y maduro.",
    expectedFeeling: "Entender es mas importante que adivinar.",
  },
  {
    id: "area-4",
    title: "Bitcoin en el mundo real",
    objective: "Mostrar que Bitcoin ya forma parte de la conversacion global.",
    tone: "Documental y claro.",
    expectedFeeling: "Esto ya no es algo marginal.",
  },
  {
    id: "area-5",
    title: "Modelos y herramientas de analisis",
    objective: "Presentar herramientas de lectura sin vender certezas.",
    tone: "Sobrio, basado en datos.",
    expectedFeeling: "Existen formas racionales de analizar el mercado.",
  },
];

export const academyModules: Module[] = [
  {
    id: "m1",
    areaId: "area-1",
    slug: "primeros-pasos-bitcoin",
    title: "Empezar sin miedo",
    coverImage: "/academy/primeros-pasos.svg",
    tagline: "Acompanamiento para dar el primer paso.",
    description:
      "Recorrido inicial para entender que estas haciendo antes de invertir, con lenguaje simple y foco en claridad.",
    audience: "public",
    lessons: [
      {
        id: "m1l1",
        slug: "por-que-existe-mcd-academy",
        title: "Por que existe MCD Academy",
        coverImage: "/academy/primeros-pasos.svg",
        duration: "01:15",
        summary:
          "La academia nace para acompanar emocional e intelectualmente a quien quiere invertir con tranquilidad.",
        youtubeId: "YtFH5dLaALs",
        audience: "public",
      },
      {
        id: "m1l2",
        slug: "que-es-una-reserva-de-valor",
        title: "Que es una reserva de valor",
        coverImage: "/academy/primeros-pasos.svg",
        duration: "01:15",
        summary:
          "Concepto clave para entender Bitcoin mas alla del precio diario.",
        youtubeId: "3JZ_D3ELwOQ",
        audience: "public",
      },
      {
        id: "m1l3",
        slug: "sistema-monetario-actual",
        title: "El sistema monetario actual",
        coverImage: "/academy/primeros-pasos.svg",
        duration: "01:30",
        summary:
          "Por que el dinero fiat pierde poder de compra y por que Bitcoin entra en la conversacion.",
        youtubeId: "L_jWHffIx5E",
        audience: "public",
      },
    ],
  },
  {
    id: "m2",
    areaId: "area-2",
    slug: "mentalidad-largo-plazo",
    title: "Pensar como inversor",
    coverImage: "/academy/mentalidad.svg",
    tagline: "Menos ruido, mas perspectiva.",
    description:
      "Bloque para entrenar criterio de largo plazo y sostener decisiones en momentos de volatilidad.",
    audience: "private",
    lessons: [
      {
        id: "m2l1",
        slug: "volatilidad-no-es-riesgo",
        title: "Volatilidad no es lo mismo que riesgo",
        coverImage: "/academy/mentalidad.svg",
        duration: "01:20",
        summary:
          "Diferencia entre movimiento de precio y perdida permanente de valor.",
        youtubeId: "9bZkp7q19f0",
        audience: "private",
      },
      {
        id: "m2l2",
        slug: "peor-enemigo-del-inversor",
        title: "El peor enemigo del inversor",
        coverImage: "/academy/mentalidad.svg",
        duration: "01:20",
        summary:
          "Como evitar decisiones impulsivas cuando el mercado se mueve fuerte.",
        youtubeId: "kJQP7kiw5Fk",
        audience: "private",
      },
      {
        id: "m2l3",
        slug: "bitcoin-largo-plazo",
        title: "Pensar Bitcoin a largo plazo",
        coverImage: "/academy/mentalidad.svg",
        duration: "01:15",
        summary:
          "Ciclos, contexto y horizonte para no caer en el ruido diario.",
        youtubeId: "fJ9rUzIMcZQ",
        audience: "private",
      },
    ],
  },
  {
    id: "m3",
    areaId: "area-3",
    slug: "educacion-financiera-decisiones",
    title: "Decidir con criterio",
    coverImage: "/academy/educacion-financiera.svg",
    tagline: "Entender antes de actuar.",
    description:
      "Bloque para entrenar fundamentos de educacion financiera y decisiones informadas.",
    audience: "private",
    lessons: [
      {
        id: "m3l1",
        slug: "educacion-financiera-base",
        title: "La educacion financiera como base",
        coverImage: "/academy/educacion-financiera.svg",
        duration: "01:20",
        summary:
          "Sin comprension no hay estrategia sostenible.",
        youtubeId: "5NV6Rdv1a3I",
        audience: "private",
      },
      {
        id: "m3l2",
        slug: "emociones-y-decisiones",
        title: "Emociones y toma de decisiones",
        coverImage: "/academy/educacion-financiera.svg",
        duration: "01:20",
        summary:
          "Como separar emocion y criterio al invertir.",
        youtubeId: "6_b7RDuLwcI",
        audience: "private",
      },
    ],
  },
  {
    id: "m4",
    areaId: "area-4",
    slug: "bitcoin-mundo-real",
    title: "Bitcoin ya es global",
    coverImage: "/academy/mundo-real.svg",
    tagline: "De nicho a adopcion institucional.",
    description:
      "Evidencias de adopcion y contexto tecnologico para entender por que Bitcoin ya forma parte del sistema financiero.",
    audience: "private",
    lessons: [
      {
        id: "m4l1",
        slug: "bitcoin-institucional",
        title: "Bitcoin ya es institucional",
        coverImage: "/academy/mundo-real.svg",
        duration: "01:15",
        summary:
          "ETFs, fondos y actores globales que validan una nueva etapa de adopcion.",
        youtubeId: "CevxZvSJLk8",
        audience: "private",
      },
      {
        id: "m4l2",
        slug: "blockchain-y-por-que-importa",
        title: "Que es blockchain y por que importa",
        coverImage: "/academy/mundo-real.svg",
        duration: "01:30",
        summary:
          "Base tecnologica de Bitcoin explicada en lenguaje claro.",
        youtubeId: "RgKAFK5djSk",
        audience: "private",
      },
    ],
  },
  {
    id: "m5",
    areaId: "area-5",
    slug: "modelos-analisis",
    title: "Modelos para leer el mercado",
    coverImage: "/academy/modelos-analisis.svg",
    tagline: "Analizar sin adivinar.",
    description:
      "Herramientas como Power Law y ciclos historicos para mirar con contexto.",
    audience: "private",
    lessons: [
      {
        id: "m5l1",
        slug: "power-law-en-simple",
        title: "Power Law en simple",
        coverImage: "/academy/modelos-analisis.svg",
        duration: "01:15",
        summary:
          "Que muestra, que no muestra y como usarlo bien.",
        youtubeId: "wDjeBNv6ip0",
        audience: "private",
      },
      {
        id: "m5l2",
        slug: "ciclos-historicos-bitcoin",
        title: "Ciclos historicos de Bitcoin",
        coverImage: "/academy/modelos-analisis.svg",
        duration: "01:15",
        summary:
          "Contexto historico para reducir ruido del corto plazo.",
        youtubeId: "KQetemT1sWc",
        audience: "private",
      },
    ],
  },
];

export const learningTracks: LearningTrack[] = [
  {
    id: "t1",
    title: "Recorrido inicial",
    description: "Primer contacto para entender mejor y avanzar con menos miedo.",
    moduleSlugs: ["primeros-pasos-bitcoin"],
  },
  {
    id: "t2",
    title: "Recorrido de conviccion",
    description:
      "Mentalidad de largo plazo para sostener decisiones con serenidad y criterio.",
    moduleSlugs: ["primeros-pasos-bitcoin", "mentalidad-largo-plazo", "educacion-financiera-decisiones"],
  },
  {
    id: "t3",
    title: "Recorrido global",
    description:
      "Contexto institucional y tecnologico para integrar Bitcoin en una vision patrimonial madura.",
    moduleSlugs: ["primeros-pasos-bitcoin", "mentalidad-largo-plazo", "educacion-financiera-decisiones", "bitcoin-mundo-real", "modelos-analisis"],
  },
];

export function getModuleBySlug(slug: string) {
  return academyModules.find((module) => module.slug === slug);
}

export function getAreaById(areaId: string) {
  return thematicAreas.find((area) => area.id === areaId);
}

export function getLesson(moduleSlug: string, lessonSlug: string) {
  const module = getModuleBySlug(moduleSlug);
  if (!module) {
    return null;
  }

  const lesson = module.lessons.find((item) => item.slug === lessonSlug);
  if (!lesson) {
    return null;
  }

  return { module, lesson, area: getAreaById(module.areaId) };
}
