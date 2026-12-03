import { BadgePoundSterling, ClipboardCheck, Radar, ShieldCheck } from "lucide-react";
import { HomeHero } from "@/components/sections/home-hero";
import { RiskRecords } from "@/components/sections/risk-records";
import { IndustryFocus } from "@/components/sections/industry-focus";
import { DiscoverySection, IntegrationsSection, PlatformConceptSection, TrustSection } from "@/components/sections/supporting-sections";
import { ConnectedIntelligence } from "@/components/platform/connected-intelligence";
import { ProductShowcase } from "@/components/platform/product-showcase";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { ConnectedPerspective } from "@/components/platform/connected-perspective";
import { SectionTransition } from "@/components/ui/section-transition";

const benefits = [
  { icon: Radar, title: "Anticipate workforce risks", copy: "Identify upcoming requirements and missing evidence." },
  { icon: ShieldCheck, title: "Protect operational continuity", copy: "Understand potentially affected assignments and staffing dependencies." },
  { icon: BadgePoundSterling, title: "Understand financial exposure", copy: "Assess potential additional costs and preventive options." },
  { icon: ClipboardCheck, title: "Strengthen management assurance", copy: "Maintain oversight of evidence, corrective actions and internal inspection readiness." },
];

const sources = ["Recruitment", "HR platforms", "Training records", "Operational schedules", "Spreadsheets"];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section id="platform" className="section-pad scroll-mt-24 bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <SectionHeading eyebrow="One connected perspective" title="Your workforce. Your operations. One connected perspective." titleLines={["Your workforce. Your operations.", "One connected perspective."]} />
            <div data-reveal>
              <p className="text-[1.05rem] leading-8 text-slate-body">Every organisation depends on having the right people, with the right credentials and capabilities, available when they are needed. Yet workforce information is often distributed across recruitment systems, HR platforms, training records, operational schedules and spreadsheets. Understanding how an emerging concern could affect service delivery, staffing availability or operating costs can require considerable manual investigation. Our platform is being designed to connect these areas.</p>
              <div className="mt-8 flex flex-wrap gap-2" data-motion-group>
                {sources.map((source) => <span key={source} data-motion-child className="rounded-full border border-slate-200 bg-platinum px-3.5 py-2 text-xs font-semibold text-slate-600">{source}</span>)}
              </div>
            </div>
          </div>
          <ConnectedPerspective />
        </div>
      </section>
      <SectionTransition />

      <section id="solutions" className="section-pad scroll-mt-24 bg-platinum">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Business benefits" title="Intelligence designed around your business" titleLines={["Intelligence designed", "around your business"]} copy="A connected approach designed to help management teams move from isolated records to informed preventive action." />
            <div data-motion="fade-up" data-motion-delay="0.2"><ButtonLink href="/solutions" variant="outline" className="shrink-0 self-start lg:self-auto">Explore Our Solutions</ButtonLink></div>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2" data-reveal-group>
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.title} className="group bg-white p-6 transition-colors hover:bg-cloud sm:p-8 lg:p-10">
                  <div className="flex items-start justify-between"><span className="flex size-11 items-center justify-center rounded-xl bg-teal/10 transition-colors group-hover:bg-teal"><Icon aria-hidden="true" className="size-5 text-teal-dark transition-colors group-hover:text-navy-deep" /></span><span className="font-heading text-xs font-bold text-slate-600">0{index + 1}</span></div>
                  <h3 className="mt-7 max-w-xs font-heading text-xl font-bold leading-7 tracking-[-0.025em] text-navy">{benefit.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">{benefit.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <SectionTransition tone="platinum" />

      <section id="product-showcase" className="section-pad scroll-mt-24 bg-white">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Product capability showcase" title="See the intelligence behind the records" titleLines={["See the intelligence", "behind the records"]} copy="Explore how a proposed management workspace could connect emerging concerns, operational dependencies, financial scenarios and accountable action." />
            <div data-motion="slide-right"><Badge className="shrink-0 self-start lg:mb-1 lg:self-auto">Conceptual interface · Fictional data</Badge></div>
          </div>
          <ProductShowcase />
        </div>
      </section>

      <SectionTransition />
      <RiskRecords />
      <SectionTransition tone="dark" />
      <ConnectedIntelligence />
      <SectionTransition />
      <IndustryFocus />
      <SectionTransition tone="platinum" />
      <IntegrationsSection />
      <SectionTransition />
      <TrustSection />
      <SectionTransition tone="platinum" />
      <PlatformConceptSection />
      <SectionTransition tone="dark" />
      <DiscoverySection />
    </>
  );
}
