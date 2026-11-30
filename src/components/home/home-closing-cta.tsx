import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { HOME_CONTENT } from "@/data/home";

export function HomeClosingCta() {
  const { closing } = HOME_CONTENT;

  return (
    <section className="bg-omk-green py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-heading-lg text-white">
            {closing.title}
          </h2>
          <p className="mt-4 max-w-xl text-body-lg text-surface-green">
            {closing.body}
          </p>
          <div className="mt-8">
            <ButtonLink href={closing.action.href} variant="accent">
              {closing.action.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
