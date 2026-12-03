import { createPageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { ArrowRight, Calculator, ClipboardCheck, FileCheck2, Fingerprint, Network, Radar, ShieldCheck } from "lucide-react";
import { solutions, type SolutionVisualKind } from "@/content/solutions";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Workforce Intelligence Solutions",
  description: "Explore proposed solutions for compliance, continuity, financial exposure and preventive action.",
  path: "/solutions",
});

const icons: Record<SolutionVisualKind, typeof Radar> = {
  compliance: FileCheck2,
  predictive: Radar,
  operational: Network,
  financial: Calculator,
  credentials: Fingerprint,
  evidence: ClipboardCheck,
  inspection: ShieldCheck,
  preventive: ClipboardCheck,
};

export default function SolutionsPage() {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
          <div className="mt-14 grid items-end gap-12 lg:grid-cols-[1fr_.75fr]">
            <div className="max-w-3xl">
              <Badge variant="dark">Proposed connected solutions</Badge>
              <h1 className="mt-7 font-heading text-[clamp(3rem,5.5vw,5rem)] leading-[1.01] font-semibold tracking-[-0.052em]">
                <span className="mask-line"><span data-hero-mask>Intelligence for the</span></span>
                <span className="mask-line text-mint"><span data-hero-mask>challenges that matter.</span></span>
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-slate-300" data-hero-fade>Workforce compliance, operational continuity and management assurance are closely connected. Explore our proposed solutions to understand these relationships and respond to emerging risks.</p>
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-3" data-hero-fade>
            {["Workforce compliance", "Operational continuity", "Management assurance"].map((item, index) => <div key={item} className="rounded-xl border border-white/12 bg-white/[0.05] p-5"><span className="text-[0.62rem] font-bold text-mint">0{index + 1}</span><p className="mt-3 font-heading text-lg font-bold">{item}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Eight connected solution areas" title="Explore the relationships behind workforce risk" titleLines={["Explore the relationships", "behind workforce risk"]} copy="Each proposed solution addresses a distinct management challenge while contributing to a connected view of readiness, exposure and accountable action." />
            <div data-motion="slide-right"><ButtonLink href="/platform" variant="outline">Explore the Platform</ButtonLink></div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2" data-reveal-group>
            {solutions.map((solution) => {
              const Icon = icons[solution.visual];
              return (
                <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="group flex min-h-[19rem] flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/35 hover:shadow-[0_20px_50px_rgba(11,31,51,0.08)] sm:p-8">
                  <div className="flex items-center justify-between"><span className="flex size-11 items-center justify-center rounded-xl bg-teal/10 transition-colors group-hover:bg-teal"><Icon aria-hidden="true" className="size-5 text-teal-dark transition-colors group-hover:text-navy-deep" /></span><span className="font-heading text-xs font-bold text-slate-600">{String(solution.order).padStart(2, "0")}</span></div>
                  <p className="mt-7 text-[0.65rem] font-bold tracking-[0.1em] text-teal-dark uppercase">{solution.name}</p>
                  <h2 className="mt-3 font-heading text-2xl font-bold leading-8 tracking-[-0.03em] text-navy">{solution.headline}</h2>
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">{solution.cardSummary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy">Explore solution <ArrowRight aria-hidden="true" className="size-4 text-teal-dark transition-transform group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-8 rounded-2xl bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center" data-motion="scale">
          <div><p className="eyebrow text-mint">A shared intelligence model</p><h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold tracking-[-0.035em]">The value is in the connections, not isolated dashboards.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">When a concern is identified, the proposed platform will help managers investigate operational impact, assess financial exposure and assign preventive actions. Following appropriate evidence verification, risks can be reassessed.</p></div>
          <ButtonLink href="/industries/domiciliary-care" variant="secondary">Explore the Initial Industry Focus</ButtonLink>
        </div>
      </section>

      <DiscoverySection id="solutions-conversation" />
    </>
  );
}
