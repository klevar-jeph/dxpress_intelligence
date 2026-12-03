import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSolution, solutions } from "@/content/solutions";
import { createPageMetadata } from "@/lib/seo/metadata";
import { SolutionPage } from "@/components/solutions/solution-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.filter((solution) => solution.slug !== "workforce-compliance").map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return createPageMetadata({ title: solution.seoTitle, description: solution.seoDescription, path: `/solutions/${slug}` });
}

export default async function SolutionRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <SolutionPage solution={solution} />;
}
