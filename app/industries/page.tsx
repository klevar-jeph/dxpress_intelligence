import { createPageMetadata } from "@/lib/seo/metadata";
import { ArrowRight, Building2, Check, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { futureIndustryOpportunities } from "@/content/industries";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Workforce Intelligence for Regulated Industries",
  description: "Explore our initial care focus and future industry opportunities.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
          <div className="mt-14 max-w-4xl">
            <Badge variant="dark">Initial focus · Longer-term vision</Badge>
            <h1 className="mt-7 font-heading text-[clamp(2.9rem,5.2vw,4.9rem)] leading-[1.02] font-semibold tracking-[-0.052em]"><span className="mask-line"><span data-hero-mask>Workforce intelligence</span></span><span className="mask-line text-mint"><span data-hero-mask>for regulated industries.</span></span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300" data-hero-fade>Organisations in regulated and workforce-intensive environments depend on appropriately trained, competent and available people. Our initial development focuses on independent domiciliary care providers in England.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="shell">
          <SectionHeading eyebrow="Where we are starting" title="Designed around domiciliary care in England" titleLines={["Designed around", "domiciliary care in England"]} copy="Our initial development focuses on independent domiciliary care providers, including single and multi-location organisations." />
          <Link href="/industries/domiciliary-care" className="group mt-12 grid overflow-hidden rounded-2xl bg-navy text-white lg:grid-cols-[1fr_.8fr]" data-motion="scale">
            <div className="p-7 sm:p-10 lg:p-12"><span className="flex size-12 items-center justify-center rounded-xl bg-teal"><HeartHandshake aria-hidden="true" className="size-6 text-navy-deep" /></span><p className="mt-7 text-[0.65rem] font-bold tracking-[0.13em] text-mint uppercase">Current industry focus</p><h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.04em]">Protect care delivery through better workforce intelligence.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">Explore how the proposed platform could connect training requirements, staffing dependencies, evidence and inspection preparation for independent domiciliary care providers.</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-mint">Explore Domiciliary Care <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span></div>
            <div className="relative min-h-64 border-t border-white/10 bg-white/[0.04] p-7 lg:border-l lg:border-t-0"><div className="hero-grid absolute inset-0" aria-hidden="true" /><div className="relative grid h-full content-center gap-3">{["Training and competency", "Staffing dependencies", "Workforce evidence", "Inspection preparation"].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] p-4"><span className="flex size-7 items-center justify-center rounded-full bg-mint/10 text-xs font-bold text-mint">0{index + 1}</span><span className="text-sm text-slate-200">{item}</span></div>)}</div></div>
          </Link>
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <SectionHeading eyebrow="Longer-term opportunities" title="A vision beyond the initial market" titleLines={["A vision beyond", "the initial market"]} copy="Future opportunities may include other regulated and workforce-intensive sectors. These are potential development opportunities, not currently available sector products." />
          <div className="grid gap-3 sm:grid-cols-2" data-reveal-group>{futureIndustryOpportunities.map((industry) => <div key={industry} className="rounded-xl border border-slate-200 bg-white p-5"><Building2 aria-hidden="true" className="size-4 text-teal-dark" /><p className="mt-3 font-heading text-base font-bold text-navy">{industry}</p><p className="mt-1 text-xs text-slate-600">Potential future exploration</p></div>)}</div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20"><div className="shell grid gap-4 md:grid-cols-3" data-reveal-group>{[{ icon: Users, title: "People", copy: "Appropriately trained, competent and available workers." }, { icon: ShieldCheck, title: "Assurance", copy: "Relevant evidence, management oversight and authorised decisions." }, { icon: Check, title: "Continuity", copy: "Planned responsibilities, staffing dependencies and preventive action." }].map((item) => { const Icon = item.icon; return <div key={item.title} className="border-t-2 border-teal pt-5"><Icon aria-hidden="true" className="size-5 text-teal-dark" /><h2 className="mt-4 font-heading text-xl font-bold text-navy">{item.title}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{item.copy}</p></div>; })}</div></section>

      <DiscoverySection id="industries-conversation" />
    </>
  );
}
