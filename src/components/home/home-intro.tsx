import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { HOME_CONTENT } from "@/data/home";

export function HomeIntro() {
  const { intro } = HOME_CONTENT;

  return (
    <section className="border-y border-border bg-surface-soft py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="text-body-sm font-medium text-omk-green">
              {intro.eyebrow}
            </p>
            <h2 className="mt-3 max-w-md font-display text-heading-lg text-foreground">
              {intro.title}
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-body-lg text-foreground">
              {intro.body}
            </p>
            <p className="mt-6">
              <TextLink
                href={intro.link.href}
                className="inline-flex min-h-11 items-center"
              >
                {intro.link.label}
              </TextLink>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
