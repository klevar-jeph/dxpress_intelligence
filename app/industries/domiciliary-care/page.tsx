import { createPageMetadata } from "@/lib/seo/metadata";
import { Check, HeartHandshake, Users } from "lucide-react";
import { careRoles, careScenario } from "@/content/industries";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CareRiskScenario } from "@/components/industries/care-risk-scenario";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Workforce Risk Intelligence for Home Care Providers",
  description: "Explore workforce compliance, staffing risk and inspection readiness for independent care providers.",
  path: "/industries/domiciliary-care",
});

export default function DomiciliaryCarePage() {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36 lg:pb-28">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Domiciliary Care" }]} />
          <div className="mt-12 grid items-center gap-16 lg:grid-cols-[1fr_.92fr] lg:gap-14">
            <div className="max-w-2xl"><Badge variant="dark">Independent care providers · England</Badge><h1 className="mt-7 font-heading text-[clamp(2.8rem,5vw,4.7rem)] leading-[1.02] font-semibold tracking-[-0.052em]"><span className="mask-line"><span data-hero-mask>Protect care delivery</span></span><span className="mask-line text-mint"><span data-hero-mask>through better</span></span><span className="mask-line text-mint"><span data-hero-mask>workforce intelligence.</span></span></h1><p className="mt-7 max-w-xl text-base leading-8 text-slate-300" data-hero-fade>Designed around the workforce challenges of independent domiciliary care providers. DXPRESS Intelligence is developing technology to help care providers anticipate emerging workforce concerns, understand potential staffing risks and maintain clearer regulatory assurance.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-fade><ButtonLink href="#care-conversation">Book a Discovery Call</ButtonLink><ButtonLink href="#practical-example" variant="secondary">Explore a Practical Example</ButtonLink></div></div>
            <CareRiskScenario />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white"><div className="shell grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><SectionHeading eyebrow="Workforce readiness" title="Reliable care depends on workforce readiness" titleLines={["Reliable care depends", "on workforce readiness"]} /><div data-reveal><p className="text-[1.05rem] leading-8 text-slate-body">Care providers manage training, recruitment assurance, competency assessments, staffing and regulatory evidence alongside daily service delivery. When information is maintained across separate systems, understanding the wider consequences of a concern can be challenging.</p><div className="mt-8 rounded-xl border-l-2 border-teal bg-platinum p-5 text-sm leading-7 text-slate-600">The proposed platform is designed to support management investigation and internal assurance. It does not replace professional judgement, employer responsibilities or regulatory decision-making.</div></div></div></section>

      <section className="section-pad bg-platinum"><div className="shell"><SectionHeading eyebrow="Forward-looking intelligence" title="See the risks ahead" titleLines={["See the risks ahead"]} copy="Explore upcoming requirements across future planning periods, connect unresolved concerns with planned assignments, assess estimated additional cover costs and maintain oversight of evidence and corrective actions. Our approach supports inspection preparation, not regulatory judgement." /><div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>{["Upcoming requirements", "Planned assignments", "Estimated cover scenarios", "Evidence and actions"].map((item, index) => <div key={item} className="bg-white p-6"><span className="text-xs font-bold text-teal-dark">0{index + 1}</span><h3 className="mt-5 font-heading text-lg font-bold leading-7 text-navy">{item}</h3></div>)}</div></div></section>

      <section id="practical-example" className="section-pad scroll-mt-24 bg-white"><div className="shell grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><div><SectionHeading eyebrow="A practical example" title="From a training reminder to the wider care context" titleLines={["From a training reminder", "to the wider care context"]} copy="A care provider may already receive reminders about training reviews. Management may also need to understand which future care assignments could be affected, whether suitable cover is available and which preventive actions require attention. We are developing technology to explore these connections." /><ol className="mt-8 space-y-4" data-reveal-group>{careScenario.map((step, index) => <li key={step.title} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal-dark">{index + 1}</span><div><h3 className="text-sm font-bold text-navy">{step.title} · {step.value}</h3><p className="mt-1 text-xs leading-6 text-slate-600">{step.note}</p></div></li>)}</ol></div><div><CareRiskScenario hero={false} /></div></div></section>

      <section className="section-pad bg-navy text-white"><div className="shell"><SectionHeading eyebrow="People responsible for care delivery" title="Designed around management responsibilities" titleLines={["Designed around", "management responsibilities"]} inverse /><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>{careRoles.map((role) => <article key={role.title} className="rounded-xl border border-white/12 bg-white/[0.05] p-5"><Users aria-hidden="true" className="size-4 text-mint" /><h3 className="mt-4 font-heading text-base font-bold">{role.title}</h3><p className="mt-3 text-xs leading-6 text-slate-400">{role.description}</p></article>)}</div></div></section>

      <section className="section-pad bg-platinum"><div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20"><SectionHeading eyebrow="Existing care systems" title="Work alongside existing care systems" titleLines={["Work alongside", "existing care systems"]} copy="Our proposed approach aims to complement existing care management, HR, training and rostering platforms. Integration feasibility will depend on available information and system access." /><div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" data-motion="slide-right"><HeartHandshake aria-hidden="true" className="size-6 text-teal-dark" /><h3 className="mt-5 font-heading text-xl font-bold text-navy">Help shape workforce intelligence in care</h3><p className="mt-4 text-sm leading-7 text-slate-600">We welcome discussions with independent care providers about their current processes and improvements that would provide genuine value.</p><ul className="mt-5 space-y-3 text-sm text-slate-600">{["No guaranteed regulatory outcomes", "No promise of compliance or CQC ratings", "Integrations subject to permissions and feasibility"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-dark" />{item}</li>)}</ul><ButtonLink href="/integrations" variant="outline" className="mt-7">Explore Our Integration Approach</ButtonLink></div></div></section>

      <DiscoverySection id="care-conversation" />
    </>
  );
}
