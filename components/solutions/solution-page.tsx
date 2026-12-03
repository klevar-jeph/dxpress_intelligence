import Link from "next/link";
import { ArrowRight, BarChart3, Check, FileSearch, Files, ShieldCheck, UserCheck } from "lucide-react";
import type { Solution } from "@/content/solutions";
import { getRelatedSolutions } from "@/content/solutions";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { SolutionHeroVisual } from "@/components/solutions/solution-hero-visual";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

const capabilityIcons = [Files, FileSearch, UserCheck, BarChart3];

export function SolutionPage({ solution }: { solution: Solution }) {
  const related = getRelatedSolutions(solution.slug);
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36 lg:pb-28">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="3" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: solution.name }]} />
          <div className="mt-12 grid items-center gap-16 lg:grid-cols-[1fr_.92fr] lg:gap-14">
            <div className="max-w-2xl">
              <Badge variant="dark" className="bg-white/[0.06]">Proposed solution · {String(solution.order).padStart(2, "0")}</Badge>
              <h1 className="mt-7 font-heading text-[clamp(2.75rem,5vw,4.65rem)] leading-[1.02] font-semibold tracking-[-0.052em] text-balance">
                <span className="mask-line"><span data-hero-mask>{solution.headlineLines[0]}</span></span>
                <span className="mask-line text-mint"><span data-hero-mask>{solution.headlineLines[1]}</span></span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300" data-hero-fade>{solution.summary}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-fade>
                <ButtonLink href="#solution-conversation">{solution.cta}</ButtonLink>
                <ButtonLink href="#capabilities" variant="secondary">View Proposed Capabilities</ButtonLink>
              </div>
            </div>
            <SolutionHeroVisual kind={solution.visual} />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <SectionHeading eyebrow="The management challenge" title={solution.problemTitle} titleLines={[solution.problemTitle]} />
          <div data-reveal>
            <p className="text-[1.05rem] leading-8 text-slate-body">{solution.problemCopy}</p>
            <div className="mt-8 rounded-xl border-l-2 border-teal bg-platinum p-5 text-sm leading-7 text-slate-600">{solution.problemNote}</div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="section-pad scroll-mt-24 bg-platinum">
        <div className="shell">
          <SectionHeading eyebrow="Proposed approach" title="From fragmented records to accountable oversight" titleLines={["From fragmented records", "to accountable oversight"]} copy="Each proposed capability contributes to a clearer management process, from consolidating requirements to verifying action." />
          <div className="mt-12 border-y border-slate-200" data-reveal-group>
            {solution.capabilities.map((capability, index) => {
              const Icon = capabilityIcons[index];
              return (
                <article key={capability.title} className="grid gap-5 border-b border-slate-200 py-7 last:border-b-0 sm:grid-cols-[auto_1fr] sm:py-8 lg:grid-cols-[auto_.65fr_1fr] lg:items-center lg:gap-10">
                  <div className="flex items-center gap-4"><span className="flex size-11 items-center justify-center rounded-xl bg-white text-teal-dark shadow-sm"><Icon aria-hidden="true" className="size-5" /></span><span className="font-heading text-xs font-bold text-slate-600">{String(index + 1).padStart(2, "0")}</span></div>
                  <h3 className="font-heading text-xl font-bold tracking-[-0.025em] text-navy">{capability.title}</h3>
                  <p className="max-w-xl text-sm leading-7 text-slate-600 sm:col-start-2 lg:col-start-auto">{capability.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div className="rounded-2xl border border-slate-200 bg-navy p-6 text-white sm:p-8" data-story="workflow">
            <div className="flex items-center justify-between"><div><p className="text-[0.62rem] font-bold tracking-[0.13em] text-mint uppercase">Illustrative workflow</p><h3 className="mt-2 font-heading text-xl font-bold">Evidence to accountable action</h3></div><Badge variant="dark">Fictional</Badge></div>
            <ol className="mt-8 space-y-0">
              {solution.workflow.map((step, index) => (
                <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0" data-workflow-step>
                  {index < solution.workflow.length - 1 ? <span className="absolute bottom-0 left-[1.05rem] top-9 w-px bg-white/15" aria-hidden="true" data-workflow-line /> : null}
                  <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-mint/25 bg-mint/10 text-xs font-bold text-mint">{index + 1}</span>
                  <div><h4 className="text-sm font-bold">{step.title}</h4><p className="mt-1.5 text-xs leading-6 text-slate-400">{step.copy}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow text-teal-dark" data-motion="fade">Management assurance</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.7rem)] leading-[1.07] font-semibold tracking-[-0.045em] text-navy" data-motion-mask><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>A clearer process for review,</span></span><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>action and verification.</span></span></h2>
            <p className="mt-6 text-base leading-8 text-slate-body" data-motion="fade-up" data-motion-delay="0.14">When a concern is identified, the proposed platform will help managers investigate its context, assign preventive actions and retain supporting evidence. Following appropriate verification, risks can be reassessed.</p>
            <ul className="mt-7 space-y-3 text-sm text-slate-600" data-motion="slide-right">
              {["Responsible owners and deadlines", "Supporting evidence and authorised decisions", "Traceable information changes", "Consistent management reporting"].map((item) => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-dark" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-platinum py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div data-reveal><ShieldCheck aria-hidden="true" className="size-6 text-teal-dark" /><h2 className="mt-5 font-heading text-2xl font-bold tracking-[-0.03em] text-navy">Responsible use and limitations</h2></div>
          <div className="text-sm leading-7 text-slate-600" data-reveal>
            <p>These are proposed capabilities, not a description of a live commercial service. {solution.limitation}</p>
            <p className="mt-4">The demonstrator uses fictional data and simulated workflows. Production availability depends on validation, development and testing. No guarantee of regulatory compliance is expressed or implied.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <p className="eyebrow text-teal-dark" data-motion="fade">Connected solutions</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2" data-reveal-group>
            {related.map((item) => (
              <Link key={item.slug} href={`/solutions/${item.slug}`} className="group rounded-xl border border-slate-200 p-6 transition-colors hover:border-teal/40 hover:bg-platinum sm:p-8">
                <p className="text-xs font-bold text-teal-dark">{item.name}</p>
                <div className="mt-3 flex items-center justify-between gap-4"><h3 className="font-heading text-xl font-bold text-navy">{item.headline}</h3><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-teal-dark transition-transform group-hover:translate-x-1" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DiscoverySection id="solution-conversation" />
    </>
  );
}
