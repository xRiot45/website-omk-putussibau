import {
  REFLECTION_CATEGORIES,
  type Reflection,
  type ReflectionCategory,
  type ReflectionSummary,
} from "@/content/types";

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

export function getReflectionCategories(
  reflections: readonly Reflection[],
): ReflectionCategory[] {
  const available = new Set(
    reflections
      .filter((reflection) => reflection.published)
      .map((reflection) => reflection.category),
  );

  return REFLECTION_CATEGORIES.filter((category) => available.has(category));
}

export function getPublishedReflectionSlugs(
  reflections: readonly Reflection[],
): string[] {
  return getPublishedReflections(reflections).map(
    (reflection) => reflection.slug,
  );
}

export function getRelatedReflections(
  current: Reflection,
  reflections: readonly Reflection[],
  limit = 3,
): Reflection[] {
  return getPublishedReflections(reflections)
    .filter(
      (reflection) =>
        reflection.slug !== current.slug &&
        reflection.category === current.category,
    )
    .slice(0, limit);
}

export function toReflectionSummary(reflection: Reflection): ReflectionSummary {
  const { body: _body, ...summary } = reflection;
  return summary;
}
