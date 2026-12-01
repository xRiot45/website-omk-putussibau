import type { MetadataRoute } from "next";

import { buildPreviewRobots } from "@/lib/robots";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return buildPreviewRobots();
}
