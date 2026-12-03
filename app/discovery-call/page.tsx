import { createPageMetadata } from "@/lib/seo/metadata";
import { CalendarDays, Check, Users } from "lucide-react";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { BookingEmbed } from "@/components/forms/booking-embed";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Book a Workforce Intelligence Discovery Call",
  description: "Book an introductory conversation about your workforce assurance requirements.",
  path: "/discovery-call",
});

export default function DiscoveryCallPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Discovery call" }]}
        badge="30-minute introductory conversation"
        title="Discover what workforce intelligence could mean for your organisation."
        titleLines={["Discover what workforce intelligence", "could mean for your organisation."]}
        summary="Book an introductory 30-minute conversation focused on your workforce structure, compliance processes, existing systems, evidence management, staffing risks and areas where improved intelligence could provide value. We welcome directors, registered managers, operations managers, HR, compliance and quality professionals."
        actions={<></>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <CalendarDays aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">A focused conversation</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            {["Workforce structure and compliance processes", "Existing systems and evidence management", "Staffing risks and operational priorities", "Where improved intelligence could help"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />{item}</li>)}
          </ul>
          <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-xs text-slate-400"><Users aria-hidden="true" className="size-4 text-mint" />No obligation to purchase or participate.</div>
        </div>
      </StandardPageHero>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Choose a time" title="Choose a convenient date and time" titleLines={["Choose a convenient", "date and time"]} copy="Where appropriate, we can arrange a guided demonstration. There is no obligation to purchase or participate." />
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5" data-reveal>
              <p className="text-sm leading-7 text-slate-600">Appointment confirmation, calendar invitation and joining instructions are supplied by the approved booking provider. DXPRESS Intelligence does not display an invented booking confirmation.</p>
            </div>
          </div>
          <BookingEmbed />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Booking fallback" title="Request a discovery conversation" titleLines={["Request a", "discovery conversation"]} copy="If online booking is unavailable, send a discovery enquiry and we will arrange a suitable time with you directly." />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-8" data-motion="slide-right">
            <EnquiryForm defaultEnquiryType="discovery" sourcePage="/discovery-call" submitLabel="Request a Discovery Call" />
          </div>
        </div>
      </section>
    </>
  );
}
