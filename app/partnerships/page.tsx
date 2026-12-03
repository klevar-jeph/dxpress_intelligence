import { createPageMetadata } from "@/lib/seo/metadata";
import { ArrowRight, BookOpenCheck, Building2, Check, GraduationCap, Handshake, HeartHandshake, Microscope, Network, Users } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Technology and Industry Partnerships",
  description: "Explore potential technology and industry collaboration.",
  path: "/partnerships",
});

const collaborators = [
  { title: "HR technology providers", icon: Users },
  { title: "Recruitment platforms", icon: Network },
  { title: "Training providers", icon: GraduationCap },
  { title: "Scheduling software providers", icon: BookOpenCheck },
  { title: "Care management software companies", icon: HeartHandshake },
  { title: "Industry specialists", icon: Building2 },
  { title: "Research organisations", icon: Microscope },
];

export default function PartnershipsPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Partnerships" }]}
        badge="Technology · Industry · Research"
        title="Building stronger connections through collaboration."
        titleLines={["Building stronger connections", "through collaboration."]}
        summary="We welcome discussions with HR, recruitment, training, scheduling and care management software providers, industry specialists and research organisations."
        actions={<ButtonLink href="#partnership-conversation">Discuss a Partnership</ButtonLink>}
      >
        <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual><Handshake aria-hidden="true" className="size-8 text-mint" /><h2 className="mt-5 font-heading text-2xl font-bold">Collaboration grounded in customer value.</h2><div className="mt-7 grid grid-cols-3 gap-3">{["Feasibility", "Exchange", "Capability"].map((item, index) => <div key={item} className="rounded-lg border border-white/10 bg-white/[0.05] p-3 text-center"><span className="text-[0.55rem] font-bold text-mint">0{index + 1}</span><p className="mt-2 text-xs text-slate-200">{item}</p></div>)}</div><p className="mt-7 text-xs leading-6 text-slate-400">Commercial partnerships depend on feasibility, security and mutually agreed arrangements.</p></div>
      </StandardPageHero>

      <section className="section-pad bg-white"><div className="shell"><SectionHeading eyebrow="Potential collaboration" title="Connect complementary expertise" titleLines={["Connect complementary expertise"]} copy="Potential collaboration includes technical feasibility, responsible information exchange and complementary capabilities. We welcome early conversations rather than assuming partnership arrangements." /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>{collaborators.map((collaborator) => { const Icon = collaborator.icon; return <article key={collaborator.title} className="group rounded-xl border border-slate-200 bg-platinum p-6"><span className="flex size-10 items-center justify-center rounded-lg bg-white text-teal-dark shadow-sm"><Icon aria-hidden="true" className="size-4" /></span><h3 className="mt-5 font-heading text-lg font-bold leading-7 text-navy">{collaborator.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">Explore potential value, feasibility and responsible collaboration.</p></article>; })}<a href="#partnership-conversation" className="group flex flex-col justify-between rounded-xl bg-navy p-6 text-white"><span className="flex size-10 items-center justify-center rounded-lg bg-teal"><Handshake aria-hidden="true" className="size-4 text-navy-deep" /></span><div className="mt-8"><h3 className="font-heading text-xl font-bold">Start a different conversation?</h3><span className="mt-3 inline-flex items-center gap-2 text-sm text-mint">Tell us about your organisation <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span></div></a></div></div></section>

      <section className="section-pad bg-platinum"><div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20"><SectionHeading eyebrow="How collaboration could work" title="Value before arrangements" titleLines={["Value before arrangements"]} copy="Commercial partnerships will depend on customer value, feasibility, security and mutually agreed arrangements." /><div className="grid gap-4 sm:grid-cols-3" data-reveal-group>{[{ number: "01", title: "Understand", copy: "Discuss customer needs, complementary capabilities and potential value." }, { number: "02", title: "Assess", copy: "Explore technical feasibility, responsible information exchange and security." }, { number: "03", title: "Agree", copy: "Define appropriate arrangements only where collaboration makes sense." }].map((step) => <article key={step.number} className="rounded-xl border border-slate-200 bg-white p-6"><span className="text-xs font-bold text-teal-dark">{step.number}</span><h3 className="mt-5 font-heading text-xl font-bold text-navy">{step.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{step.copy}</p></article>)}</div></div></section>

      <section className="bg-navy py-16 text-white sm:py-20"><div className="shell grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div data-reveal><h2 className="font-heading text-2xl font-bold">Responsible information exchange</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">Potential integrations and partnerships are subject to system permissions, data quality, technical feasibility, security and appropriate contractual arrangements. No current integration partners are implied.</p></div><div className="flex items-center gap-2 text-sm text-mint"><Check aria-hidden="true" className="size-4" />No confirmed partner claims</div></div></section>

      <DiscoverySection id="partnership-conversation" />
    </>
  );
}
