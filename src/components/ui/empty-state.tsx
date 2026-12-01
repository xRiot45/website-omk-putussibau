import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

type EmptyStateProps = {
  title: string;
  message: string;
  action?: { label: string; href: string };
};

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="max-w-2xl rounded-lg border border-border bg-surface-soft p-6 sm:p-8">
          <h2 className="font-display text-heading-md text-foreground">
            {title}
          </h2>
          <p className="mt-3 text-body-md text-foreground">{message}</p>
          {action ? (
            <p className="mt-4">
              <TextLink
                href={action.href}
                className="inline-flex min-h-11 items-center"
              >
                {action.label}
              </TextLink>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
