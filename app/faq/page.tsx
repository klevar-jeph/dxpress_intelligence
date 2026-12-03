import { createPageMetadata } from "@/lib/seo/metadata";
import { HelpCircle } from "lucide-react";
import { faqs } from "@/content/faqs";
import { StandardPageHero } from "@/components/sections/standard-page-hero";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers about our proposed workforce intelligence platform.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <StandardPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        badge="Frequently asked questions"
        title="Answers about the proposed platform."
        titleLines={["Answers about", "the proposed platform."]}
        summary="These answers explain the current development status, initial market focus, integration approach and responsible limitations of DXPRESS Intelligence."
        actions={<ButtonLink href="/request-demo">Request a Demonstration</ButtonLink>}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8" data-hero-visual>
          <HelpCircle aria-hidden="true" className="size-8 text-mint" />
          <h2 className="mt-5 font-heading text-2xl font-bold">Clear before you enquire.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">The production platform is not yet available. An interactive concept demonstrator is available for guided discussions.</p>
          <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">No public pricing or package charges are published.</p>
        </div>
      </StandardPageHero>

      <section className="section-pad bg-platinum">
        <div className="shell grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Fifteen launch questions" titleLines={["Fifteen", "launch questions"]} copy="Use each disclosure below to expand the answer." />
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white" data-reveal-group>
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b border-slate-100 last:border-0" open={index === 0}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-7">
                  <span className="font-heading text-base font-bold leading-7 text-navy sm:text-lg">{faq.question}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="px-5 pb-6 sm:px-7">
                  <p className="max-w-3xl text-sm leading-7 text-slate-600">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <DiscoverySection id="faq-conversation" />
    </>
  );
}
