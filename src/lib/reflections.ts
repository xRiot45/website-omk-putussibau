import type { Reflection, ReflectionSummary } from "@/content/types";

function newestFirst(a: { date: string }, b: { date: string }): number {
  return b.date.localeCompare(a.date);
}

export function getPublishedReflections(
  reflections: readonly Reflection[],
): Reflection[] {
  return reflections
    .filter((reflection) => reflection.published)
    .sort(newestFirst);
}

export function getPublishedReflectionSlugs(
  reflections: readonly Reflection[],
): string[] {
  return getPublishedReflections(reflections).map(
    (reflection) => reflection.slug,
  );
}

export function toReflectionSummary(reflection: Reflection): ReflectionSummary {
  const { body: _body, ...summary } = reflection;
  return summary;
}
