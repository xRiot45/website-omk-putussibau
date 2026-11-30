import { Container } from "@/components/ui/container";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lead: string;
};

export function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-omk-green">{eyebrow}</p>
          <h1 className="mt-3 font-display text-display-lg text-foreground">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-muted">{lead}</p>
        </div>
      </Container>
    </section>
  );
}
