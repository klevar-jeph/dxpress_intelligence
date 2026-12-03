import { createPageMetadata } from "@/lib/seo/metadata";
import { Check, FileSearch, MonitorPlay } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Request a Workforce Intelligence Demonstration",
  description: "Request a guided demonstration of our interactive product concept.",
  path: "/request-demo",
});

export default function RequestDemoPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a demonstration" }]}
        badge="Guided product concept"
        title="Experience a more connected approach to workforce intelligence."
        titleLines={["Experience a more connected approach", "to workforce intelligence."]}
        summary="Explore our interactive product concept through a guided demonstration, including executive intelligence, risk forecasts, operational impact, financial exposure, preventive actions, credentials, employee evidence, inspection readiness and integrations. We will discuss the areas relevant to your organisation."
        actions={<></>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <MonitorPlay aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">What you can explore</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            {["Executive intelligence and risk forecasts", "Operational impact and financial exposure", "Credentials, evidence and inspection readiness", "Integrations and management briefings"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />{item}</li>)}
          </ul>
        </div>
      </StandardPageHero>

      <section className="bg-navy py-14 text-white">
        <div className="shell grid gap-8 lg:grid-cols-3" data-reveal-group>
          {[
            ["Fictional information is used", "The demonstrator contains simulated records and no real workforce data."],
            ["Workflows are simulated", "The concept illustrates proposed capabilities, not production behaviour."],
            ["There is no purchase commitment", "A demonstration is a research and discovery conversation."],
          ].map(([title, copy]) => <div key={title} className="rounded-xl border border-white/12 bg-white/[0.05] p-5"><h2 className="font-heading text-lg font-bold">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-300">{copy}</p></div>)}
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Demonstration request" title="Tell us where to focus the walkthrough" titleLines={["Tell us where to focus", "the walkthrough"]} copy="Complete the form below and we will contact you to arrange a suitable time." />
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5" data-reveal>
              <FileSearch aria-hidden="true" className="size-5 text-teal-dark" />
              <p className="mt-4 text-sm leading-7 text-slate-600">Please mention the systems and workforce processes most relevant to your organisation. Do not include employee records, patient information, identity documents or sensitive personal information.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8" data-motion="slide-right">
            <EnquiryForm defaultEnquiryType="demo" sourcePage="/request-demo" submitLabel="Request a Demonstration" />
          </div>
        </div>
      </section>
    </>
  );
}
