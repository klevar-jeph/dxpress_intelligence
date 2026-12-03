import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo/metadata";

const indexingEnabled = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: indexingEnabled ? "/" : undefined,
      disallow: indexingEnabled ? ["/api/", "/maintenance"] : "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
