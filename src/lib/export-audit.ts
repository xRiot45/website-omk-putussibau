export type ExportHtmlFile = {
  path: string;
  content: string;
};

export type ExportSnapshot = {
  html: readonly ExportHtmlFile[];
  robots: string;
  sitemapExists: boolean;
  removedRouteDirs?: readonly string[];
};

const removedRoutes = [
  { label: "/tentang-kami", pattern: /href="\/tentang-kami(?:"|#|\/)/ },
  { label: "/kegiatan", pattern: /href="\/kegiatan(?:"|#|\/)/ },
  { label: "/galeri", pattern: /href="\/galeri(?:"|#|\/)/ },
  { label: "/berita/", pattern: /href="\/berita\/"/ },
  { label: "/spiritualitas/", pattern: /href="\/spiritualitas\/"/ },
  { label: "/kontak", pattern: /href="\/kontak(?:"|#|\/)/ },
] as const;

export function auditExport(snapshot: ExportSnapshot): string[] {
  const errors: string[] = [];

  if (!snapshot.sitemapExists) {
    errors.push("out/sitemap.xml harus ada");
  }

  for (const directory of snapshot.removedRouteDirs ?? []) {
    errors.push(`out/${directory}/ tidak boleh ada`);
  }

  if (!/^User-Agent:\s*\*\s*$/m.test(snapshot.robots)) {
    errors.push("robots.txt harus memuat User-Agent: *");
  }

  if (!/^Allow:\s*\/\s*$/m.test(snapshot.robots)) {
    errors.push("robots.txt harus memuat Allow: /");
  }

  if (/^Disallow:\s*\/\s*$/m.test(snapshot.robots)) {
    errors.push("robots.txt tidak boleh memuat Disallow: /");
  }

  if (snapshot.html.length === 0) {
    errors.push("Tidak ada file HTML di out");
  }

  for (const file of snapshot.html) {
    const isErrorPage = /^(?:404|_not-found)(?:\/|\.html$)/.test(file.path);

    if (
      !isErrorPage &&
      /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(file.content)
    ) {
      errors.push(`${file.path}: meta robots noindex tidak boleh ada`);
    }

    for (const route of removedRoutes) {
      if (route.pattern.test(file.content)) {
        errors.push(`${file.path}: tautan route lama ${route.label}`);
      }
    }

    if (/style="[^"]*opacity:\s*0(?:[;"]|$)/.test(file.content)) {
      errors.push(`${file.path}: konten first paint disembunyikan opacity 0`);
    }
  }

  return errors;
}
