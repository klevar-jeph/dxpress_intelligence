import { ArrowDown, BrainCircuit, Database, ShieldCheck, Users } from "lucide-react";

const groups = [
  { title: "Understand", subtitle: "Connected workforce context", icon: Users, items: ["Workforce Register", "Digital Workforce Passport", "Training & Evidence"] },
  { title: "Anticipate", subtitle: "Forward-looking intelligence", icon: BrainCircuit, items: ["Predictive Risk", "Operational Impact", "Financial Exposure"] },
  { title: "Assure", subtitle: "Accountable management action", icon: ShieldCheck, items: ["Preventive Actions", "Inspection Readiness", "Audit History"] },
];

export function PlatformArchitecture() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white sm:p-8 lg:p-10" data-story="process">
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative">
        <div className="mx-auto max-w-md rounded-xl border border-mint/20 bg-mint/[0.08] p-5 text-center" data-process-step>
          <p className="text-[0.62rem] font-bold tracking-[0.14em] text-mint uppercase">Executive Intelligence Dashboard</p>
          <p className="mt-2 text-xs leading-6 text-slate-300">Emerging risks · Operational exposure · Evidence · Outstanding actions</p>
        </div>
        <div className="mx-auto my-5 h-8 w-px bg-teal" aria-hidden="true" />
        <div className="grid gap-3 lg:grid-cols-3">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.title} className="rounded-xl border border-white/12 bg-white/[0.055] p-5" data-process-step>
                <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-teal/15"><Icon aria-hidden="true" className="size-4 text-mint" /></span><div><h3 className="font-heading text-lg font-bold">{group.title}</h3><p className="text-[0.58rem] text-slate-400">{group.subtitle}</p></div></div>
                <ul className="mt-5 space-y-2.5">{group.items.map((item) => <li key={item} className="rounded-md bg-white/[0.05] px-3 py-2.5 text-xs text-slate-300">{item}</li>)}</ul>
              </div>
            );
          })}
        </div>
        <div className="my-5 flex justify-center" aria-hidden="true"><ArrowDown className="size-4 text-mint" /></div>
        <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5" data-process-step>
          <div className="flex items-center gap-3"><Database aria-hidden="true" className="size-4 text-mint" /><h3 className="text-sm font-bold">Connected foundation</h3></div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">{["Cross-System Integration Hub", "Management Intelligence Assistant", "Customer Administration"].map((item) => <div key={item} className="rounded-md bg-white/[0.05] px-3 py-2.5 text-xs text-slate-300">{item}</div>)}</div>
        </div>
      </div>
      <p className="relative mt-6 text-center text-[0.62rem] text-slate-400">Proposed module relationships · Conceptual architecture · Not a live commercial service</p>
    </div>
  );
}
