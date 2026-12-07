import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Brand } from "@/components/ui/brand";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences-trigger";
import { site } from "@/lib/site";

const groups = [
  {
    title: "Platform",
    links: [
      { label: "Platform overview", href: "/platform" },
      { label: "Management intelligence", href: "/platform#module-architecture" },
      { label: "Predictive Risk", href: "/solutions/predictive-risk" },
      { label: "Inspection Readiness", href: "/solutions/inspection-readiness" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions overview", href: "/solutions" },
      { label: "Workforce Compliance", href: "/solutions/workforce-compliance" },
      { label: "Operational Impact", href: "/solutions/operational-intelligence" },
      { label: "Financial Exposure", href: "/solutions/financial-intelligence" },
      { label: "Preventive Actions", href: "/solutions/preventive-actions" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Industries overview", href: "/industries" },
      { label: "Domiciliary care", href: "/industries/domiciliary-care" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Trust and Security", href: "/trust-security" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "FAQs", href: "/faq" },
      { label: "Demonstrations", href: "/request-demo" },
      { label: "Early access", href: "/early-access" },
      { label: "Discovery call", href: "/discovery-call" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Notice", href: "/privacy" },
      { label: "Cookie Notice", href: "/cookies" },
      { label: "Website Terms", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep pb-8 pt-16 text-white sm:pt-20">
      <Container>
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1fr_2.2fr]">
          <div className="max-w-sm">
            <Brand />
            <p className="mt-6 text-sm leading-7 text-slate-300">
              Developing workforce intelligence technology to help organisations anticipate risks, protect operational continuity and make informed decisions.
            </p>
            <p className="mt-5 text-xs font-bold tracking-[0.15em] text-mint uppercase">{site.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-bold tracking-[0.14em] text-slate-400 uppercase">{group.title}</h2>
                <ul className="mt-5 space-y-3.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="rounded-sm text-sm text-slate-300 transition-colors hover:text-mint">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {group.title === "Legal" ? <li><CookiePreferencesTrigger /></li> : null}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5 border-b border-white/10 py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-300">Explore the interactive product concept using fictional information and simulated workflows.</p>
          <a
            href={site.demonstratorUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm font-semibold text-mint transition-colors hover:text-white"
          >
            Open demonstrator <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs leading-5 text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>DXPRESS Intelligence is a trading name of DXPRESS LIMITED, registered in England and Wales (company number 13465555).</p>
          <p>© 2026 DXPRESS LIMITED. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
