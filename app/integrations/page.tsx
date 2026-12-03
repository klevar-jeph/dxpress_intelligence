import { createPageMetadata } from "@/lib/seo/metadata";
import { Check, DatabaseZap, FileSpreadsheet, PlugZap, ShieldCheck } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { IntegrationArchitecture } from "@/components/platform/integration-architecture";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Connected Workforce Intelligence",
  description: "Explore connections across existing workforce and operational systems.",
  path: "/integrations",
});

const sources = ["HR systems", "Recruitment platforms", "Learning management systems", "Rostering platforms", "Care management systems", "Finance and payroll systems", "CSV and spreadsheet imports"];
const considerations = ["Field mapping", "Validation", "Source traceability", "Duplicate review", "Synchronisation", "Security and permissions"];

export default function IntegrationsPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Integrations" }]}
        badge="Proposed integration-led approach"
        title="Your existing systems. Connected intelligence."
        titleLines={["Your existing systems.", "Connected intelligence."]}
        summary="Our proposed integration-led approach brings together relevant information without unnecessary system replacement. Availability depends on permissions, third-party capabilities, data quality and technical feasibility."
        actions={<><ButtonLink href="#integration-architecture">Explore the Architecture</ButtonLink><ButtonLink href="/partnerships" variant="secondary">Contact Us About Partnerships</ButtonLink></>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual><PlugZap aria-hidden="true" className="size-7 text-mint" /><h2 className="mt-5 font-heading text-2xl font-bold">Complement rather than unnecessarily replace.</h2><div className="mt-6 space-y-3">{["Connect relevant information", "Validate and organise records", "Preserve source traceability", "Assess feasibility before implementation"].map((item) => <div key={item} className="flex gap-2.5 text-sm text-slate-300"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />{item}</div>)}</div><p className="mt-7 text-xs leading-6 text-slate-400">No confirmed integration partners or supported integrations are claimed.</p></div>
      </StandardPageHero>

      <section className="section-pad bg-white"><div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><SectionHeading eyebrow="Potential information sources" title="Relevant information. Connected with purpose." titleLines={["Relevant information.", "Connected with purpose."]} copy="Potential sources are determined by customer requirements, available information and the management questions that need to be investigated." /><div className="grid gap-3 sm:grid-cols-2" data-reveal-group>{sources.map((source, index) => <div key={source} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-platinum p-4"><span className="flex size-9 items-center justify-center rounded-lg bg-white text-teal-dark shadow-sm">{index === sources.length - 1 ? <FileSpreadsheet aria-hidden="true" className="size-4" /> : <DatabaseZap aria-hidden="true" className="size-4" />}</span><h3 className="text-sm font-bold text-navy">{source}</h3></div>)}</div></div></section>

      <section id="integration-architecture" className="section-pad scroll-mt-24 bg-platinum"><div className="shell"><SectionHeading eyebrow="Illustrative architecture" title="From existing records to connected intelligence" titleLines={["From existing records", "to connected intelligence"]} copy="An illustrative approach to mapping, validating and organising information before it supports management intelligence. Actual architecture depends on system access and technical assessment." /><div className="mt-12"><IntegrationArchitecture id="integration-architecture-map" /></div></div></section>

      <section className="section-pad bg-white"><div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20"><div><SectionHeading eyebrow="Technical considerations" title="Connection alone does not resolve data quality" titleLines={["Connection alone does not", "resolve data quality"]} copy="Connecting systems does not automatically resolve accuracy, completeness, consistency or timeliness concerns. Information ownership and system capabilities must be assessed before integrating." /></div><div className="grid gap-3 sm:grid-cols-2" data-reveal-group>{considerations.map((item) => <div key={item} className="rounded-xl border border-slate-200 p-5"><Check aria-hidden="true" className="size-4 text-teal-dark" /><h3 className="mt-3 font-heading text-base font-bold text-navy">{item}</h3></div>)}</div></div></section>

      <section className="bg-navy py-16 text-white sm:py-20"><div className="shell grid items-center gap-8 lg:grid-cols-[auto_1fr_auto]"><ShieldCheck aria-hidden="true" className="size-7 text-mint" /><div data-reveal><h2 className="font-heading text-2xl font-bold">Feasibility before promises</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">Integration availability depends on system permissions, APIs, third-party capabilities, data quality, commercial arrangements and technical feasibility. Simulated synchronisation in the demonstrator is not a functioning integration.</p></div><ButtonLink href="#integration-conversation" variant="secondary">Discuss Your Existing Systems</ButtonLink></div></section>

      <DiscoverySection id="integration-conversation" />
    </>
  );
}
