import { createPageMetadata } from "@/lib/seo/metadata";
import { BookOpenCheck } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { InsightsExplorer } from "@/components/insights/insights-explorer";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Workforce Compliance and Risk Insights",
  description: "Practical perspectives on workforce risk, evidence and technology.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        badge="Resources and insights"
        title="Perspectives on workforce intelligence."
        titleLines={["Perspectives on", "workforce intelligence."]}
        summary="Explore practical insights into workforce compliance, operational risk, regulatory assurance, data management and responsible technology. Our resources are intended for business leaders, registered managers and workforce professionals."
        actions={<>
          <a href="#insights-library" className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-teal px-5 py-3 text-sm font-bold text-navy-deep transition-all hover:-translate-y-0.5 hover:bg-mint">
            Explore Articles
          </a>
          <a href="/request-demo" className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/10">
            Request a Demonstration
          </a>
        </>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <BookOpenCheck aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">Five launch perspectives.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">Workforce Intelligence, Operational Resilience, Regulatory Assurance, Data and Technology, and Business Intelligence.</p>
          <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">Articles are published from the approved Phase One content set. Regulatory items remain subject to editorial review.</p>
        </div>
      </StandardPageHero>

      <section id="insights-library" className="section-pad scroll-mt-24 bg-platinum">
        <div className="shell">
          <SectionHeading eyebrow="Insights library" title="Search and filter launch articles" titleLines={["Search and filter", "launch articles"]} copy="Use the filters to find the perspective most relevant to your organisation." />
          <div className="mt-10"><InsightsExplorer /></div>
        </div>
      </section>

      <DiscoverySection id="insights-conversation" />
    </>
  );
}
