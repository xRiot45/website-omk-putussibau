import type { MetadataRoute } from "next";

export function buildPreviewRobots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
