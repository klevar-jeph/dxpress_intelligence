import { CalendarDays, Check, FileCheck2, Fingerprint, GitPullRequestArrow, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { IntegrationArchitecture } from "@/components/platform/integration-architecture";
import { site } from "@/lib/site";

export function IntegrationsSection() {
  return (
    <section id="integrations" className="section-pad scroll-mt-24 bg-white">
      <div className="shell grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Integration-led approach"
            title="Designed to complement your existing technology"
            titleLines={["Designed to complement", "your existing technology"]}
            copy="Our proposed integration-led approach aims to connect relevant information from existing HR, recruitment, training and scheduling systems without unnecessary replacement. Options depend on customer requirements, data availability and technical feasibility."
          />
          <div data-motion="fade-up" data-motion-delay="0.2"><ButtonLink href="/integrations" variant="outline" className="mt-8">Explore Our Integration Approach</ButtonLink></div>
        </div>
        <IntegrationArchitecture />
      </div>
    </section>
  );
}

const principles = [
  { icon: Fingerprint, title: "Data responsibility", copy: "Privacy by design and data minimisation." },
  { icon: FileCheck2, title: "Evidence traceability", copy: "Visible sources, changes and verification." },
  { icon: GitPullRequestArrow, title: "Explainable intelligence", copy: "Rules and assumptions managers can investigate." },
  { icon: ShieldCheck, title: "Human oversight", copy: "Technology supporting authorised decisions." },
];

export function TrustSection() {
  return (
    <section id="trust" className="section-pad scroll-mt-24 bg-platinum">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
          <SectionHeading eyebrow="Responsible technology" title="Responsible intelligence. Informed decisions." titleLines={["Responsible intelligence.", "Informed decisions."]} copy="Our development approach prioritises data protection, evidence traceability, explainable risk intelligence and human oversight." />
          <p id="trust-principles" className="border-l-2 border-teal pl-5 text-sm leading-7 text-slate-600" data-reveal>Proposed security requirements must be implemented and tested before live deployment. We do not provide regulatory certification, official inspection ratings or guarantees of compliance.</p>
        </div>
        <div className="mt-12 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return <div key={principle.title} className={`py-7 sm:px-6 ${index > 0 ? "border-t border-slate-200 sm:border-t-0 sm:border-l" : ""} ${index === 2 ? "sm:border-l-0 sm:border-t lg:border-l lg:border-t-0" : ""} ${index === 3 ? "sm:border-t lg:border-t-0" : ""}`}><Icon aria-hidden="true" className="size-5 text-teal-dark" /><h3 className="mt-4 font-heading text-base font-bold text-navy">{principle.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{principle.copy}</p></div>;
          })}
        </div>
        <div className="mt-10" data-motion="fade-up"><ButtonLink href="/trust-security" variant="navy">Discover Our Approach to Trust and Security</ButtonLink></div>
      </div>
    </section>
  );
}

export function PlatformConceptSection() {
  return (
    <section id="platform-concept" className="dark-surface relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <div className="hero-glow absolute -left-72 -top-72 size-[45rem]" aria-hidden="true" />
      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <p className="eyebrow text-mint" data-motion="fade">Interactive product concept</p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,4vw,3.75rem)] leading-[1.07] font-semibold tracking-[-0.045em]" data-motion-mask><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>Explore the platform concept</span></span></h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300" data-motion="fade-up" data-motion-delay="0.14">Our interactive demonstrator uses fictional information to illustrate how workforce risks, operational exposure and corrective actions could work together. We invite organisations to explore the concept and contribute to its development.</p>
          <p className="mt-4 text-xs leading-6 text-slate-400">Fictional information · Simulated workflows · Not a live commercial service · No purchase commitment</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col" data-motion="slide-right">
          <ButtonLink href="#discovery-call">Request a Guided Demonstration</ButtonLink>
          <ButtonLink href={site.demonstratorUrl} external variant="secondary">Open Interactive Concept</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function DiscoverySection({ id = "discovery-call" }: { id?: string }) {
  return (
    <section id={id} className="section-pad scroll-mt-24 bg-white">
      <div className="shell grid overflow-hidden rounded-2xl border border-slate-200 bg-platinum lg:grid-cols-[1.1fr_.9fr]" data-motion="scale">
        <div className="p-7 sm:p-10 lg:p-14">
          <p className="eyebrow text-teal-dark" data-motion="fade">Start a conversation</p>
          <h2 className="mt-5 max-w-xl font-heading text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.045em] text-balance text-navy" data-motion-mask><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>Let’s understand your</span></span><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>workforce challenges</span></span></h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-body" data-motion="fade-up" data-motion-delay="0.14">Speak with us about your current processes, existing systems and workforce assurance priorities.</p>
          <ButtonLink href="/discovery-call" variant="navy" className="mt-8">Book a Discovery Call</ButtonLink>
        </div>
        <div className="border-t border-slate-200 bg-white p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12" data-motion="slide-right">
          <CalendarDays aria-hidden="true" className="size-6 text-teal-dark" />
          <h3 className="mt-5 font-heading text-xl font-bold tracking-[-0.025em] text-navy">A focused 30-minute discovery call</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
            {["Your workforce structure and compliance processes", "Existing systems and evidence management", "Staffing risks and operational priorities", "Where improved intelligence could provide value"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-dark" />{item}</li>)}
          </ul>
          <div className="mt-6 rounded-lg border border-slate-200 bg-platinum p-4 text-xs leading-6 text-slate-600">
            <strong className="block text-navy">Appointment integrity</strong>
            Booking confirmation, calendar invitation and joining instructions are supplied by the approved booking provider. DXPRESS Intelligence does not display an invented booking confirmation.
          </div>
        </div>
      </div>
    </section>
  );
}
