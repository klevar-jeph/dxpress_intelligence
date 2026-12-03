import { AlertTriangle, Check, Clock3, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const priorities = [
  { requirement: "Moving and handling", person: "Sarah M. · North", days: "5 days", assignments: "5 assignments", tone: "text-amber-800 bg-amber-50" },
  { requirement: "Right-to-work follow-up", person: "Amelia R. · Kettering", days: "12 days", assignments: "10 assignments", tone: "text-amber-800 bg-amber-50" },
  { requirement: "Medication competency", person: "Michael E. · North", days: "19 days", assignments: "7 assignments", tone: "text-slate-700 bg-slate-100" },
];

export function HeroIntelligence() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem] lg:ml-auto" data-hero-visual>
      <div className="absolute -right-12 -top-12 size-48 rounded-full bg-teal/10 blur-3xl" data-parallax="5" aria-hidden="true" />
      <div className="relative rounded-2xl border border-white/15 bg-[#edf3f7] p-2.5 product-shadow sm:p-3">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-slate-300" />
              <span className="size-2 rounded-full bg-slate-300" />
              <span className="size-2 rounded-full bg-teal" />
            </div>
            <Badge className="px-2.5 py-1 text-[0.54rem]">Concept · Fictional data</Badge>
          </div>

          <div className="bg-cloud p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.62rem] font-bold tracking-[0.12em] text-slate-600 uppercase">Executive intelligence</p>
                <h2 className="mt-1 font-heading text-lg font-bold tracking-[-0.025em] text-navy sm:text-xl">Workforce risk horizon</h2>
              </div>
              <div className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[0.62rem] font-semibold text-slate-600 shadow-sm">Next 30 days</div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: "Emerging concerns", value: "08", detail: "+3 this week" },
                { label: "Assignments exposed", value: "24", detail: "Across 3 locations" },
                { label: "Evidence coverage", value: "86%", detail: "11 of 13 verified" },
              ].map((metric) => (
                <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-2.5 sm:p-3.5">
                  <p className="truncate text-[0.53rem] font-semibold text-slate-600 sm:text-[0.6rem]">{metric.label}</p>
                  <p className="mt-1 font-heading text-xl font-bold tracking-[-0.04em] text-navy sm:text-2xl">{metric.value}</p>
                  <p className="mt-0.5 hidden text-[0.56rem] text-slate-600 sm:block">{metric.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[0.65rem] font-bold text-navy">Risk forecast</p>
                  <p className="text-[0.55rem] text-slate-600">30 / 60 / 90 days</p>
                </div>
                <svg viewBox="0 0 260 88" className="mt-3 w-full" role="img" aria-label="Illustrative rising concern forecast over 30, 60 and 90 days">
                  <path d="M8 72H252M8 43H252M8 14H252" stroke="#e2e8f0" strokeWidth="1" />
                  <path d="M8 67C40 64 52 59 79 57C111 55 119 42 147 40C180 38 192 24 222 20C234 18 243 14 252 11V76H8Z" fill="#0D9488" opacity=".08" />
                  <path d="M8 67C40 64 52 59 79 57C111 55 119 42 147 40C180 38 192 24 222 20C234 18 243 14 252 11" fill="none" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="79" cy="57" r="3.5" fill="#fff" stroke="#0D9488" strokeWidth="2" />
                  <circle cx="147" cy="40" r="3.5" fill="#fff" stroke="#0D9488" strokeWidth="2" />
                  <circle cx="222" cy="20" r="3.5" fill="#fff" stroke="#0D9488" strokeWidth="2" />
                </svg>
                <div className="flex justify-between text-[0.52rem] font-medium text-slate-600"><span>30 days</span><span>60 days</span><span>90 days</span></div>
              </div>
              <div className="hidden rounded-lg border border-slate-200 bg-navy p-3.5 text-white sm:block">
                <div className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-3.5 text-mint" />
                  <p className="text-[0.65rem] font-bold">Management briefing</p>
                </div>
                <p className="mt-3 text-[0.62rem] leading-5 text-slate-300">Review the earliest deadlines and assess assignment impact before allocating actions.</p>
                <div className="mt-3 flex items-center gap-2 rounded-md bg-white/[0.07] p-2 text-[0.56rem] text-mint">
                  <Check aria-hidden="true" className="size-3" /> Rules and assumptions visible
                </div>
              </div>
            </div>

            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5">
                <p className="text-[0.65rem] font-bold text-navy">Priority requirements</p>
                <p className="text-[0.55rem] font-semibold text-teal-dark">Review all</p>
              </div>
              <ul className="divide-y divide-slate-100">
                {priorities.map((item, index) => (
                  <li key={item.requirement} className={`grid grid-cols-[1fr_auto] items-center gap-3 px-3.5 py-2.5 ${index === 2 ? "hidden sm:grid" : ""}`}>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-amber-50"><AlertTriangle aria-hidden="true" className="size-3 text-amber-700" /></span>
                      <div className="min-w-0">
                        <p className="truncate text-[0.61rem] font-bold text-navy">{item.requirement}</p>
                        <p className="mt-0.5 truncate text-[0.52rem] text-slate-600">{item.person} · {item.assignments}</p>
                      </div>
                    </div>
                    <span className={`rounded px-2 py-1 text-[0.52rem] font-bold ${item.tone}`}>{item.days}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-7 -left-5 hidden w-48 rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_18px_45px_rgba(2,12,24,0.22)] sm:block" data-parallax="3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-teal/10"><Clock3 aria-hidden="true" className="size-3.5 text-teal-dark" /></span>
          <p className="text-[0.65rem] font-bold text-navy">Preventive action</p>
        </div>
        <p className="mt-2 text-[0.58rem] leading-4 text-slate-600">Owner assigned · Due in 3 days</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-2/3 rounded-full bg-teal" /></div>
      </div>
    </div>
  );
}
