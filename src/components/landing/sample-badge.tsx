type SampleBadgeProps = {
  tone?: "light" | "dark";
  className?: string;
  label?: string;
};

export function SampleBadge({
  tone = "light",
  className = "",
  label = "Konten contoh",
}: SampleBadgeProps) {
  const color = tone === "dark" ? "text-gold-light" : "text-forest-800";

  return (
    <span
      className={`inline-flex border border-current px-2 py-1 text-[11px] uppercase tracking-[0.14em] ${color} ${className}`.trim()}
    >
      {label}
    </span>
  );
}
