"use client";

type CategoryFilterProps = {
  categories: readonly string[];
  active: string;
  onChange: (category: string) => void;
  label: string;
};

export function CategoryFilter({
  categories,
  active,
  onChange,
  label,
}: CategoryFilterProps) {
  if (categories.length < 2) return null;

  return (
    <fieldset className="min-w-0 border-b border-border">
      <legend className="sr-only">{label}</legend>
      <div className="flex flex-wrap gap-x-5">
        {["Semua", ...categories].map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(category)}
              className={`min-h-11 border-b-2 px-1 text-body-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green ${
                selected
                  ? "border-omk-green text-omk-green"
                  : "border-transparent text-foreground hover:text-omk-green"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
