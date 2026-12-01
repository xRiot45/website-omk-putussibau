import { TextLink } from "@/components/ui/text-link";
import type { Activity } from "@/content/types";
import { formatDate } from "@/lib/date";

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="border-t border-border pt-5">
      <div className="flex flex-wrap gap-x-3 text-body-sm">
        <span className="font-medium text-omk-green">{activity.category}</span>
        {activity.date ? (
          <time dateTime={activity.date} className="text-muted">
            {formatDate(activity.date)}
          </time>
        ) : null}
      </div>
      <h2 className="mt-2 font-display text-heading-md text-foreground">
        {activity.title}
      </h2>
      <p className="mt-2 max-w-2xl text-body-md text-muted">
        {activity.excerpt}
      </p>
      {activity.link ? (
        <p className="mt-3">
          <TextLink
            href={activity.link.href}
            className="inline-flex min-h-11 items-center"
          >
            {activity.link.label}
          </TextLink>
        </p>
      ) : null}
    </article>
  );
}
