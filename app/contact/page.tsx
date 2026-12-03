import { createPageMetadata } from "@/lib/seo/metadata";
import { AlertTriangle, Building2, MessageSquare, ShieldAlert } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Contact DXPRESS Intelligence",
  description: "Discuss workforce challenges, demonstrations and partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        badge="Conversations, not sales pressure"
        title="Let’s start a conversation."
        titleLines={["Let’s start", "a conversation."]}
        summary="Whether you are exploring workforce intelligence, operational assurance, product development or technology partnerships, we welcome the opportunity to speak with you. Tell us about your organisation and requirements."
        actions={<></>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <MessageSquare aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">A useful first conversation</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">Current processes, existing systems, workforce assurance priorities and the challenges that matter most to your teams.</p>
          <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-xs text-slate-400"><Building2 aria-hidden="true" className="size-4 text-mint" />Independent domiciliary care providers in England are the initial focus.</div>
        </div>
      </StandardPageHero>

      <section className="bg-amber-50 py-6">
        <div className="shell flex gap-3 rounded-xl border border-amber-200 bg-white p-4 text-sm leading-7 text-amber-950" role="note" data-reveal>
          <AlertTriangle aria-hidden="true" className="mt-1 size-5 shrink-0 text-amber-700" />
          <p><strong>Please do not include employee records, patient information, identity documents or sensitive personal information.</strong></p>
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Enquiry" title="Tell us about your organisation" titleLines={["Tell us about", "your organisation"]} copy="Submit an enquiry and we will be in touch to discuss your requirements." />
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5" data-reveal>
              <ShieldAlert aria-hidden="true" className="size-5 text-teal-dark" />
              <p className="mt-4 text-sm leading-7 text-slate-600">If your message concerns a production platform once available, a separate secure route and contractual arrangements will be provided. This corporate website is not a workforce record system.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8" data-motion="slide-right">
            <EnquiryForm defaultEnquiryType="general" sourcePage="/contact" submitLabel="Submit an Enquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
