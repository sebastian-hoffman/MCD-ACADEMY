import Link from "next/link";
import { academyModules, thematicAreas } from "@/lib/content";
import { AcademiaClient } from "./_client";

export default async function AcademiaPage() {
  const allLessons = academyModules.flatMap((module) =>
    module.lessons.map((lesson) => ({
      ...lesson,
      moduleId: module.id,
      moduleTitle: module.title,
      moduleSlug: module.slug,
      areaId: module.areaId,
      moduleCoverImage: module.coverImage,
      audience: module.audience,
    })),
  );

  return <AcademiaClient lessons={allLessons} areas={thematicAreas} />;
}
