import { CalendarClock, ClipboardCheck, Route, UserCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const connections = [
  { icon: CalendarClock, label: "Workforce signal", value: "Training review", note: "Due in 12 days" },
  { icon: Route, label: "Operational dependency", value: "6 assignments", note: "Competency required" },
  { icon: UserCheck, label: "Cover assessment", value: "2 need attention", note: "Suitable cover review" },
  { icon: ClipboardCheck, label: "Preventive action", value: "Owner assigned", note: "Evidence required" },
];

export function RiskRecords() {
  return (
    <section id="risk-records" className="dark-surface section-pad relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 opacity-40 hero-grid" aria-hidden="true" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <SectionHeading eyebrow="Connected context" title="Understand the risks behind the records" titleLines={["Understand the risks", "behind the records"]} inverse />
          <p className="max-w-xl text-base leading-8 text-slate-300 lg:justify-self-end" data-reveal>
            A training review approaching its due date may appear straightforward. But what if the employee is scheduled to deliver services requiring that competency? Which assignments could be affected? Is suitable cover available? Who is responsible for addressing the concern? These are the connections we are developing technology to help organisations understand.
          </p>
        </div>

        <div className="relative mt-14" data-story="risk">
          <div className="absolute inset-x-0 -top-5 h-px bg-white/10"><span className="block h-px bg-teal" data-risk-progress /></div>
          <div className="absolute right-0 top-0 rounded-full border border-mint/20 bg-mint/[0.07] px-3 py-1.5 text-[0.58rem] font-bold tracking-[0.12em] text-mint uppercase">Illustrative scenario</div>
          <ol className="grid gap-3 pt-10 md:grid-cols-4 md:pt-0">
            {connections.map((connection, index) => {
              const Icon = connection.icon;
              return (
                <li key={connection.label} className="relative rounded-xl border border-white/12 bg-white/[0.055] p-5 backdrop-blur-sm sm:p-6" data-risk-card>
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-mint/20 bg-mint/10"><Icon aria-hidden="true" className="size-4 text-mint" /></span>
                    <span className="font-heading text-xs font-bold text-slate-500">0{index + 1}</span>
                  </div>
                  <p className="mt-6 text-[0.61rem] font-bold tracking-[0.12em] text-slate-400 uppercase">{connection.label}</p>
                  <h3 className="mt-2 font-heading text-xl font-bold tracking-[-0.025em] text-white">{connection.value}</h3>
                  <p className="mt-1 text-xs text-slate-400">{connection.note}</p>
                  {index < connections.length - 1 ? <span className="absolute -right-3 top-1/2 z-10 hidden size-2 -translate-y-1/2 rounded-full bg-teal md:block" aria-hidden="true" data-risk-indicator /> : null}
                </li>
              );
            })}
          </ol>
          <p className="mt-5 text-xs leading-6 text-slate-400">Fictional information used to explain the proposed relationship between records, operational dependencies and accountable action.</p>
        </div>
      </div>
    </section>
  );
}
