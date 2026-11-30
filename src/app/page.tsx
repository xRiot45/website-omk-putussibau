import Image from "next/image";

const swatches = [
  { label: "Forest Green", className: "bg-omk-green" },
  { label: "Golden Yellow", className: "bg-omk-yellow" },
  { label: "Catholic Red", className: "bg-omk-red" },
  { label: "Royal Blue", className: "bg-omk-blue" },
  { label: "Cross Brown", className: "bg-omk-brown" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-8 p-5 sm:p-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Image
          src="/assets/logo.png"
          alt="Logo OMK Santo Yohanes Berchmans"
          width={96}
          height={96}
          priority
        />
        <div>
          <p className="text-xs font-semibold tracking-widest text-omk-green uppercase">
            M0 — Uji fondasi
          </p>
          <h1 className="font-display text-4xl text-foreground sm:text-5xl">
            OMK Santo Yohanes Berchmans
          </h1>
        </div>
      </header>

      <p className="max-w-prose text-base text-muted">
        Token warna, tipografi, gambar, dan static export berfungsi.
      </p>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {swatches.map((swatch) => (
          <li
            key={swatch.label}
            className="overflow-hidden rounded-card border border-border bg-surface"
          >
            <div className={`h-16 ${swatch.className}`} />
            <p className="p-3 text-sm text-foreground">{swatch.label}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
