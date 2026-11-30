const LOCAL_SITE_URL = "http://localhost:3000";

type SiteEnv = Record<string, string | undefined>;

export function getSiteUrl(env: SiteEnv = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost}`;
  }

  if (env.VERCEL === "1") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL is required on Vercel",
    );
  }

  return LOCAL_SITE_URL;
}
