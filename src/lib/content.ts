import type { Activity } from "@/content/types";

export function getPublishedActivities(
  activities: readonly Activity[],
): Activity[] {
  return activities
    .filter((activity) => activity.published)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}
