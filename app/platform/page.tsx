import { createPageMetadata } from "@/lib/seo/metadata";
import { BrainCircuit, Calculator, ClipboardCheck, FileCheck2, Fingerprint, History, LayoutDashboard, Network, PlugZap, Radar, Settings2, ShieldCheck, Sparkles, Users } from "lucide-react";
import { platformModules, type PlatformModule } from "@/content/platform";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroIntelligence } from "@/components/platform/hero-intelligence";
import { PlatformArchitecture } from "@/components/platform/platform-architecture";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Workforce Risk Intelligence Platform",
  description: "Explore our proposed platform connecting compliance, risk, operational exposure and assurance.",
  path: "/platform",
});

const icons = {
  dashboard: LayoutDashboard,
  workforce: Users,
  risk: Radar,
  operations: Network,
  financial: Calculator,
  actions: ClipboardCheck,
  passport: Fingerprint,
  evidence: FileCheck2,
  inspection: ShieldCheck,
  integrations: PlugZap,
  assistant: Sparkles,
  administration: Settings2,
  audit: History,
};

const groups: PlatformModule["group"][] = ["Intelligence", "Workforce", "Assurance", "Foundation"];

export default function PlatformPage() {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36 lg:pb-28">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Platform" }]} />
          <div className="mt-12 grid items-center gap-16 lg:grid-cols-[1fr_.95fr] lg:gap-14">
            <div className="max-w-2xl">
              <Badge variant="dark">Platform concept under validation</Badge>
              <h1 className="mt-7 font-heading text-[clamp(2.9rem,5.2vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.052em]">
                <span className="mask-line"><span data-hero-mask>One platform.</span></span>
                <span className="mask-line text-mint"><span data-hero-mask>A clearer understanding</span></span>
                <span className="mask-line text-mint"><span data-hero-mask>of workforce risk.</span></span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300" data-hero-fade>DXPRESS Intelligence is developing a connected platform designed to help management teams understand emerging risks, assess their potential consequences and coordinate preventive action.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-fade><ButtonLink href="#module-architecture">Explore the Architecture</ButtonLink><ButtonLink href="/trust-security" variant="secondary">Learn About Trust and Security</ButtonLink></div>
            </div>
            <HeroIntelligence />
          </div>
        </div>
      </section>

      <section id="module-architecture" className="section-pad scroll-mt-24 bg-white">
        <div className="shell">
          <SectionHeading eyebrow="Connected architecture" title="Thirteen proposed modules. One management perspective." titleLines={["Thirteen proposed modules.", "One management perspective."]} copy="The proposed modules are designed to work together, connecting workforce records and evidence with forward-looking intelligence, operational consequences and accountable management action." align="center" />
          <div className="mt-12" data-motion="scale"><PlatformArchitecture /></div>
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell">
          <SectionHeading eyebrow="Proposed capabilities" title="Explore the platform modules" titleLines={["Explore the platform modules"]} copy="Each module has a distinct role within the proposed architecture. Capabilities remain subject to validation, development and testing." />
          <div className="mt-12 space-y-14">
            {groups.map((group) => (
              <div key={group}>
                <div className="flex items-center gap-3" data-motion="fade"><span className="h-px w-8 bg-teal" /><h2 className="font-heading text-xl font-bold tracking-[-0.025em] text-navy">{group}</h2></div>
                <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
                  {platformModules.filter((module) => module.group === group).map((module) => {
                    const Icon = icons[module.icon];
                    return <article key={module.name} className="rounded-xl border border-slate-200 bg-white p-6"><span className="flex size-10 items-center justify-center rounded-lg bg-teal/10"><Icon aria-hidden="true" className="size-4 text-teal-dark" /></span><h3 className="mt-5 font-heading text-lg font-bold leading-7 tracking-[-0.02em] text-navy">{module.name}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{module.description}</p></article>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="From concern to assurance" title="A connected management workflow" titleLines={["A connected", "management workflow"]} copy="When a concern is identified, the proposed platform will help managers investigate operational impact, assess financial exposure and assign preventive actions. Following appropriate evidence verification, risks can be reassessed." />
          <ol className="grid gap-3 sm:grid-cols-2" data-reveal-group>
            {["Identify emerging workforce concerns", "Investigate operational and financial consequences", "Assign owners and preventive actions", "Verify evidence and reassess risk"].map((item, index) => <li key={item} className="rounded-xl border border-slate-200 bg-platinum p-5"><span className="text-xs font-bold text-teal-dark">0{index + 1}</span><p className="mt-3 font-heading text-lg font-bold leading-7 text-navy">{item}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="shell grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div data-reveal><div className="flex items-center gap-3"><BrainCircuit aria-hidden="true" className="size-5 text-mint" /><h2 className="font-heading text-2xl font-bold">Product concept disclaimer</h2></div><p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">The demonstrator uses fictional data and simulated workflows. Production availability depends on validation, development and testing. No production integrations, customer dashboards, subscriptions or live commercial services are represented here.</p></div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col" data-motion="slide-right"><ButtonLink href="/#platform-concept">Request a Product Demonstration</ButtonLink><ButtonLink href="/integrations" variant="secondary">Explore Integrations</ButtonLink></div>
        </div>
      </section>

      <DiscoverySection id="platform-conversation" />
    </>
  );
}
