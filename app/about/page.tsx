import { createPageMetadata } from "@/lib/seo/metadata";
import { Check, Compass, Eye, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "About DXPRESS Intelligence",
  description: "Learn about our mission and responsible development approach.",
  path: "/about",
});

const principles = [
  { title: "Customer-led development", copy: "Start with real workforce challenges and validate where intelligence could provide genuine value.", icon: Users },
  { title: "Responsible innovation", copy: "Assess practical value, data responsibility, security and human oversight as capabilities develop.", icon: Lightbulb },
  { title: "Transparency", copy: "Make proposed capabilities, assumptions and limitations clear to customers and stakeholders.", icon: Eye },
  { title: "Accountability", copy: "Support authorised decisions, responsible owners and traceable management action.", icon: ShieldCheck },
  { title: "Data responsibility", copy: "Prioritise privacy by design, data minimisation and appropriate information handling.", icon: Compass },
  { title: "Continuous improvement", copy: "Use customer feedback, technical assessment and controlled learning to refine the approach.", icon: Check },
];

export default function AboutPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        badge="DXPRESS Intelligence · Under DXPRESS LIMITED"
        title="Building intelligence for more resilient organisations."
        titleLines={["Building intelligence for", "more resilient organisations."]}
        summary="DXPRESS Intelligence is a technology initiative under DXPRESS LIMITED, focused on workforce readiness, operational continuity and management assurance. We are developing a connected approach to identify emerging concerns, understand potential consequences and take preventive action."
        actions={<ButtonLink href="#about-conversation">Contact Our Team</ButtonLink>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <p className="text-[0.65rem] font-bold tracking-[0.13em] text-mint uppercase">Our purpose</p>
          <h2 className="mt-4 font-heading text-2xl font-bold leading-9 tracking-[-0.03em]">Technology that helps organisations anticipate, understand and act.</h2>
          <div className="mt-7 space-y-4">{["Workforce readiness", "Operational continuity", "Management assurance"].map((item, index) => <div key={item} className="flex items-center gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"><span className="flex size-7 items-center justify-center rounded-full bg-mint/10 text-xs font-bold text-mint">0{index + 1}</span><span className="text-sm text-slate-200">{item}</span></div>)}</div>
          <p className="mt-7 text-xs leading-6 text-slate-400">A technology initiative in customer discovery and validation, not a live commercial SaaS service.</p>
        </div>
      </StandardPageHero>

      <section className="section-pad bg-white"><div className="shell grid gap-5 lg:grid-cols-2"><article className="rounded-2xl bg-navy p-7 text-white sm:p-10" data-motion="slide-left"><p className="eyebrow text-mint">Our mission</p><h2 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.035em]">Develop responsible workforce intelligence technology.</h2><p className="mt-5 text-sm leading-7 text-slate-300">Our mission is to develop responsible workforce intelligence technology that helps organisations anticipate risks, protect operational continuity and make informed decisions.</p></article><article className="rounded-2xl border border-slate-200 bg-platinum p-7 sm:p-10" data-motion="slide-right"><p className="eyebrow text-teal-dark">Our vision</p><h2 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.035em] text-navy">Become a trusted workforce risk intelligence provider.</h2><p className="mt-5 text-sm leading-7 text-slate-600">Our vision is to become a trusted workforce risk intelligence technology provider supporting regulated organisations across multiple industries.</p></article></div></section>

      <section className="section-pad bg-platinum"><div className="shell"><SectionHeading eyebrow="How we develop" title="Principles before promises" titleLines={["Principles before promises"]} copy="Our principles are customer-led development, responsible innovation, transparency, accountability, data responsibility and continuous improvement." /><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>{principles.map((principle) => { const Icon = principle.icon; return <article key={principle.title} className="rounded-xl border border-slate-200 bg-white p-6"><Icon aria-hidden="true" className="size-5 text-teal-dark" /><h3 className="mt-5 font-heading text-lg font-bold text-navy">{principle.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{principle.copy}</p></article>; })}</div></div></section>

      <section className="section-pad bg-white"><div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><SectionHeading eyebrow="Phased development" title="Validate carefully. Develop responsibly." titleLines={["Validate carefully.", "Develop responsibly."]} copy="We follow a phased approach from customer discovery and technical assessment to controlled pilots and improvement. Each stage depends on evidence, readiness and separate approval." /><ol data-story="workflow">{["Customer discovery and real-world requirements", "Technical and integration feasibility assessment", "Controlled pilots subject to readiness and approval", "Evaluation, learning and responsible improvement"].map((item, index) => <li key={item} className="relative flex gap-4 border-b border-slate-200 pb-6 pt-5" data-workflow-step>{index < 3 ? <span className="absolute bottom-0 left-[1.05rem] top-12 h-6 w-px bg-slate-200" data-workflow-line aria-hidden="true" /> : null}<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal-dark">0{index + 1}</span><h3 className="pt-1.5 font-heading text-lg font-bold leading-7 text-navy">{item}</h3></li>)}</ol></div></section>

      <DiscoverySection id="about-conversation" />
    </>
  );
}
