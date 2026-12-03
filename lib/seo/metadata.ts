import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export function createPageMetadata({
  title,
  description,
  path,
}: Readonly<{ title: string; description: string; path: string }>): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | DXPRESS Intelligence`,
      description,
      url: path,
      siteName: "DXPRESS Intelligence",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${title} | DXPRESS Intelligence`,
      description,
    },
  };
}
