import { ArrowDownToLine, CalendarDays, Check, DatabaseZap, FileCheck2, GitPullRequestArrow } from "lucide-react";
import { cn } from "@/lib/utils";

const systems = ["HR systems", "Recruitment", "Learning management", "Rostering", "Care management", "Finance & payroll", "CSV imports"];
const sourceIcons = [DatabaseZap, GitPullRequestArrow, FileCheck2, CalendarDays];

export function IntegrationArchitecture({ id = "integration-map", className }: { id?: string; className?: string }) {
  return (
    <div id={id} className={cn("relative overflow-hidden rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-8", className)} data-story="integration">
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-2.5">
          {systems.slice(0, 4).map((system, index) => {
            const Icon = sourceIcons[index];
            return <div key={system} data-integration-source className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-xs font-semibold text-navy"><Icon aria-hidden="true" className="size-4 text-teal-dark" />{system}</div>;
          })}
        </div>
        <div className="flex items-center justify-center gap-2 sm:flex-col" aria-hidden="true"><span className="h-px w-8 bg-teal sm:h-8 sm:w-px" /><span data-integration-core className="flex size-12 items-center justify-center rounded-full bg-teal text-navy-deep shadow-[0_0_0_8px_rgba(13,148,136,.09)]"><ArrowDownToLine className="size-5" /></span><span className="h-px w-8 bg-teal sm:h-8 sm:w-px" /></div>
        <div className="rounded-xl bg-navy p-5 text-white" data-integration-output>
          <p className="text-[0.6rem] font-bold tracking-[0.13em] text-mint uppercase">Connected intelligence</p>
          <h3 className="mt-3 font-heading text-xl font-bold tracking-[-0.025em]">Validate. Connect. Understand.</h3>
          <ul className="mt-5 space-y-3 text-xs text-slate-300">
            {["Field mapping and validation", "Source traceability", "Duplicate and data-quality review", "Security and permission assessment"].map((item) => <li key={item} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-mint" />{item}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
        {systems.slice(4).map((system) => <span key={system} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[0.63rem] font-semibold text-slate-600">{system}</span>)}
      </div>
      <p className="mt-4 text-[0.65rem] leading-5 text-slate-600">Illustrative architecture only. No confirmed integration partners or supported integrations are implied.</p>
    </div>
  );
}
