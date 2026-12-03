import { createPageMetadata } from "@/lib/seo/metadata";
import { BrainCircuit, Check, Eye, FileCheck2, Fingerprint, KeyRound, LockKeyhole, ShieldCheck, Siren, UserCheck } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Trust, Security and Responsible Technology",
  description: "Learn about our proposed security, privacy and transparent intelligence approach.",
  path: "/trust-security",
});

const requirements = [
  { title: "Privacy by design", copy: "Consider privacy, retention and individual rights throughout architecture and development.", icon: Eye },
  { title: "Data minimisation", copy: "Limit information collection and processing to appropriate, defined purposes.", icon: Fingerprint },
  { title: "Access control", copy: "Require authentication and appropriate role-based access before live deployment.", icon: KeyRound },
  { title: "Encryption and secure storage", copy: "Define, implement and test appropriate encryption and secure storage requirements.", icon: LockKeyhole },
  { title: "Customer data separation", copy: "Design and validate appropriate separation of customer information.", icon: ShieldCheck },
  { title: "Evidence traceability", copy: "Retain relevant sources, information changes, evidence reviews and decisions.", icon: FileCheck2 },
  { title: "Explainable calculations", copy: "Make risk rules, information and assumptions available for management investigation.", icon: BrainCircuit },
  { title: "Human oversight", copy: "Support authorised management decisions rather than replacing employer responsibilities.", icon: UserCheck },
  { title: "Responsible AI assessment", copy: "Assess practical value, accuracy, privacy, security and human oversight before introducing AI.", icon: BrainCircuit },
  { title: "Monitoring and incidents", copy: "Define and test monitoring and incident-management arrangements before live deployment.", icon: Siren },
];

export default function TrustSecurityPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trust and Security" }]}
        badge="Proposed requirements · No certification claims"
        title="Trust begins with responsible technology."
        titleLines={["Trust begins with", "responsible technology."]}
        summary="Our proposed architecture will consider privacy by design, data minimisation, retention and individual rights. Production security requirements must be implemented and tested before live deployment."
        actions={<ButtonLink href="#trust-conversation">Contact Our Team</ButtonLink>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual><ShieldCheck aria-hidden="true" className="size-8 text-mint" /><h2 className="mt-5 font-heading text-2xl font-bold">Responsible by design, verified before claims.</h2><div className="mt-6 space-y-4">{["Proposed controls are not presented as implemented", "No certifications or regulatory approvals claimed", "Live workforce data requires appropriate arrangements"].map((item) => <div key={item} className="flex gap-2.5 text-sm leading-6 text-slate-300"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />{item}</div>)}</div><p className="mt-7 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">Demonstrations use fictional data and simulated workflows.</p></div>
      </StandardPageHero>

      <section className="section-pad bg-platinum"><div className="shell"><SectionHeading eyebrow="Proposed production requirements" title="Controls to implement and test before live deployment" titleLines={["Controls to implement and test", "before live deployment"]} copy="These are proposed architecture and development requirements, not a statement that every control is already implemented or independently verified." /><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>{requirements.map((requirement) => { const Icon = requirement.icon; return <article key={requirement.title} className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><Icon aria-hidden="true" className="size-5 text-teal-dark" /><span className="text-[0.55rem] font-bold tracking-[0.1em] text-slate-600 uppercase">Proposed</span></div><h3 className="mt-5 font-heading text-lg font-bold text-navy">{requirement.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{requirement.copy}</p></article>; })}</div></div></section>

      <section className="section-pad bg-white"><div className="shell grid gap-5 lg:grid-cols-2"><article className="rounded-2xl bg-navy p-7 text-white sm:p-9" data-motion="slide-left"><BrainCircuit aria-hidden="true" className="size-6 text-mint" /><h2 className="mt-5 font-heading text-2xl font-bold">Explainable intelligence and human judgement</h2><p className="mt-4 text-sm leading-7 text-slate-300">Risk calculations should be explainable. Technology supports authorised management decisions and does not replace employer responsibilities or regulatory judgement. Initial forecasts may use transparent business rules.</p></article><article className="rounded-2xl border border-slate-200 bg-platinum p-7 sm:p-9" data-motion="slide-right"><ShieldCheck aria-hidden="true" className="size-6 text-teal-dark" /><h2 className="mt-5 font-heading text-2xl font-bold text-navy">No regulatory or compliance guarantees</h2><p className="mt-4 text-sm leading-7 text-slate-600">We do not provide regulatory certification, official inspection ratings or guarantees of compliance. Internal assessments are not official ratings, and demonstrations do not establish production security controls.</p></article></div></section>

      <section className="bg-platinum py-16 sm:py-20"><div className="shell grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><SectionHeading eyebrow="Information handling" title="Live information requires appropriate arrangements" titleLines={["Live information requires", "appropriate arrangements"]} /><div className="text-sm leading-7 text-slate-600" data-reveal><p>Live workforce information will not be processed until appropriate security, privacy, contractual and operational arrangements are established.</p><p className="mt-4">Website visitors must not submit employee records, DBS information, patient information, identity documents or other sensitive workforce records through this corporate website.</p></div></div></section>

      <DiscoverySection id="trust-conversation" />
    </>
  );
}
