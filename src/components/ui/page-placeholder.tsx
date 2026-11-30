import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

type PagePlaceholderProps = {
  title: string;
  message: string;
  action?: {
    label: string;
    href: string;
  };
};

export function PagePlaceholder({
  title,
  message,
  action,
}: PagePlaceholderProps) {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <h1 className="font-display text-display-lg text-foreground">
            {title}
          </h1>
          <p className="mt-5 text-body-md text-muted">{message}</p>
          {action ? (
            <p className="mt-8">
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
