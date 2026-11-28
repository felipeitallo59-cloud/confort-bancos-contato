import type { MetadataRoute } from "next";

import { site } from "@/config/site";

// Liberado para buscadores e para os robôs de busca das IAs.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
