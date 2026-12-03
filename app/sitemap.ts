import type { MetadataRoute } from "next";
import { solutions } from "@/content/solutions";
import { articles } from "@/content/articles";
import { siteUrl } from "@/lib/seo/metadata";

const staticPaths = [
  "/",
  "/platform",
  "/solutions",
  "/industries",
  "/industries/domiciliary-care",
  "/about",
  "/integrations",
  "/trust-security",
  "/partnerships",
  "/insights",
  "/faq",
  "/request-demo",
  "/early-access",
  "/contact",
  "/discovery-call",
  "/privacy",
  "/cookies",
  "/terms",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date();
  const solutionUrls = solutions.map((solution) => ({
    url: `${siteUrl}/solutions/${solution.slug}`,
    lastModified: today,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const articleUrls = articles.map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: today,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPaths.map((path) => ({
      url: `${siteUrl}${path === "/" ? "" : path}`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...solutionUrls,
    ...articleUrls,
  ];
}
