type SectionHeadingProps = {
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  title,
  lead,
  tone = "light",
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const titleColor = tone === "dark" ? "text-ivory" : "text-forest-800";
  const leadColor = tone === "dark" ? "text-ivory/70" : "text-muted";

  return (
    <div className={className}>
      <h2
        className={`max-w-4xl text-balance font-display text-display-lg font-light leading-[1.06] ${titleColor} ${titleClassName}`.trim()}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-body-lg leading-relaxed ${leadColor}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
