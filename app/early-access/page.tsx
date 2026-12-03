import { createPageMetadata } from "@/lib/seo/metadata";
import { Check, Compass, Rocket, Users } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "DXPRESS Intelligence Early Access",
  description: "Register interest in discovery and future pilots.",
  path: "/early-access",
});

export default function EarlyAccessPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Early access" }]}
        badge="Customer discovery and product development"
        title="Help shape the future of workforce intelligence."
        titleLines={["Help shape the future", "of workforce intelligence."]}
        summary="Register interest in our customer discovery and product development programme. Share your challenges, explore the concept, contribute feedback and express interest in future pilots. We particularly welcome independent domiciliary care providers in England, including single and multi-location organisations."
        actions={<></>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <Rocket aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">What participation could involve</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            {["An introductory discussion", "Exploration of the interactive concept", "Feedback on your real management challenges", "Interest in possible future pilots"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />{item}</li>)}
          </ul>
        </div>
      </StandardPageHero>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-4 md:grid-cols-3" data-reveal-group>
          <div className="rounded-xl border border-slate-200 p-5"><Compass aria-hidden="true" className="size-5 text-teal-dark" /><h2 className="mt-4 font-heading text-lg font-bold text-navy">Customer-led</h2><p className="mt-3 text-sm leading-7 text-slate-600">We start with real workforce challenges and validate where intelligence could provide genuine value.</p></div>
          <div className="rounded-xl border border-slate-200 p-5"><Users aria-hidden="true" className="size-5 text-teal-dark" /><h2 className="mt-4 font-heading text-lg font-bold text-navy">Care providers welcome</h2><p className="mt-3 text-sm leading-7 text-slate-600">We particularly welcome independent domiciliary care providers in England.</p></div>
          <div className="rounded-xl border border-slate-200 p-5"><Rocket aria-hidden="true" className="size-5 text-teal-dark" /><h2 className="mt-4 font-heading text-lg font-bold text-navy">No automatic pilot</h2><p className="mt-3 text-sm leading-7 text-slate-600">Pilot participation depends on readiness, requirements and appropriate arrangements.</p></div>
        </div>
      </section>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Early access registration" title="Register your interest" titleLines={["Register", "your interest"]} copy="We may contact you for an introductory discussion. Registration creates no purchase commitment or guarantee of a pilot place." />
            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-950" data-reveal>
              Pilot participation depends on readiness, agreed requirements and appropriate contractual and information protection arrangements.
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8" data-motion="slide-right">
            <EnquiryForm defaultEnquiryType="early-access" sourcePage="/early-access" submitLabel="Register Your Interest" />
          </div>
        </div>
      </section>
    </>
  );
}
