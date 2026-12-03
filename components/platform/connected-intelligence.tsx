import { BadgeCheck, ChartNoAxesCombined, ClipboardCheck, Database, GitBranch, Radar, ScanSearch } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { title: "Connect workforce information", icon: Database },
  { title: "Validate and organise information", icon: BadgeCheck },
  { title: "Identify emerging risks", icon: Radar },
  { title: "Assess operational consequences", icon: GitBranch },
  { title: "Estimate potential financial exposure", icon: ChartNoAxesCombined },
  { title: "Assign preventive actions", icon: ClipboardCheck },
  { title: "Monitor resolution and assurance", icon: ScanSearch },
];

export function ConnectedIntelligence() {
  return (
    <section id="connected-intelligence" className="section-pad scroll-mt-24 bg-white">
      <div className="shell">
        <SectionHeading
          eyebrow="Connected intelligence"
          title="From workforce information to preventive action"
          titleLines={["From workforce information", "to preventive action"]}
          copy="Connect relevant information. Understand its quality and workforce readiness. Anticipate emerging risks and potential consequences. Act by assigning responsibilities and monitoring progress. Assure through supporting evidence and management oversight."
          align="center"
        />
        <div className="relative mt-14 lg:mt-20" data-story="process">
          <svg className="absolute left-0 top-6 hidden h-10 w-full lg:block" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M35 20H1165" stroke="#DCE5EC" strokeWidth="2" />
            <path data-process-line d="M35 20H1165" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <ol className="relative grid gap-3 lg:grid-cols-7 lg:gap-2">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="group relative flex gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:text-center" data-process-step>
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-teal/25 bg-white text-teal-dark shadow-[0_0_0_6px_#fff] transition-colors group-hover:bg-teal group-hover:text-navy-deep lg:mx-auto">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-[0.61rem] font-bold tracking-[0.13em] text-slate-600 uppercase">Step {String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1.5 font-heading text-sm font-bold leading-6 tracking-[-0.015em] text-navy lg:mx-auto lg:max-w-[9.5rem]">{step.title}</h3>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-6 text-slate-600">Proposed workflow. Capabilities remain subject to customer validation, technical feasibility, development and testing.</p>
      </div>
    </section>
  );
}
