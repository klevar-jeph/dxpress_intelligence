"use client";

import { useId, useRef, useState } from "react";
import { Calculator, Check, LayoutDashboard, Network, ShieldCheck, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const views = [
  { id: "executive", label: "Executive intelligence", icon: LayoutDashboard, description: "A management view of emerging concerns, exposure and evidence." },
  { id: "forecast", label: "Risk forecasting", icon: TrendingUp, description: "Transparent 30, 60 and 90-day planning horizons." },
  { id: "operations", label: "Operational impact", icon: Network, description: "Connect requirements with assignments and locations." },
  { id: "financial", label: "Financial exposure", icon: Calculator, description: "Explore scenarios using visible, configurable assumptions." },
] as const;

type ViewId = (typeof views)[number]["id"];

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <p className="text-[0.67rem] font-semibold text-slate-600">{label}</p>
      <p className="mt-2 font-heading text-2xl font-bold tracking-[-0.04em] text-navy sm:text-3xl">{value}</p>
      <p className="mt-1 text-[0.65rem] text-slate-600">{note}</p>
    </div>
  );
}

function ExecutiveView() {
  return (
    <>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <Metric label="Open concerns" value="08" note="Next 30 days" />
        <Metric label="Assignments" value="24" note="Potentially affected" />
        <Metric label="Actions closed" value="12" note="Evidence verified" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1.35fr_.65fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between"><h4 className="text-xs font-bold text-navy">Concern trajectory</h4><span className="text-[0.62rem] text-slate-600">Illustrative</span></div>
          <svg viewBox="0 0 460 150" className="mt-5 w-full" role="img" aria-label="Fictional concern trajectory rising across a 90-day planning period">
            {[25, 65, 105].map((y) => <path key={y} d={`M12 ${y}H448`} stroke="#e2e8f0" />)}
            <path d="M12 116C70 111 89 98 133 99C190 100 204 76 252 73C303 70 328 45 369 43C401 41 426 29 448 23V130H12Z" fill="#0D9488" opacity=".08" />
            <path d="M12 116C70 111 89 98 133 99C190 100 204 76 252 73C303 70 328 45 369 43C401 41 426 29 448 23" fill="none" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
            <path d="M12 121C90 118 152 117 214 105C289 91 341 92 448 68" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 6" />
          </svg>
          <div className="flex justify-between text-[0.6rem] text-slate-600"><span>Today</span><span>30 days</span><span>60 days</span><span>90 days</span></div>
        </div>
        <div className="rounded-xl bg-navy p-5 text-white">
          <ShieldCheck aria-hidden="true" className="size-5 text-mint" />
          <h4 className="mt-4 text-xs font-bold">Management assurance</h4>
          <p className="mt-3 text-xs leading-6 text-slate-300">Each concern retains its source, owner, assumptions and evidence history.</p>
          <div className="mt-5 space-y-2.5">
            {["Source traceable", "Owner assigned", "Human review"].map((item) => <div key={item} className="flex items-center gap-2 text-[0.68rem] text-slate-200"><Check aria-hidden="true" className="size-3.5 text-mint" />{item}</div>)}
          </div>
        </div>
      </div>
    </>
  );
}

function ForecastView() {
  const periods = [
    { period: "30 days", count: 8, width: "34%", note: "Immediate review" },
    { period: "60 days", count: 14, width: "61%", note: "Plan intervention" },
    { period: "90 days", count: 21, width: "91%", note: "Forward visibility" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-[1.2fr_.8fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h4 className="text-xs font-bold text-navy">Requirements entering review horizon</h4>
        <div className="mt-7 space-y-7">
          {periods.map((period) => (
            <div key={period.period}>
              <div className="flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-navy">{period.period}</p><p className="mt-1 text-[0.65rem] text-slate-600">{period.note}</p></div><p className="font-heading text-2xl font-bold text-navy">{period.count}</p></div>
              <div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal" style={{ width: period.width }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-platinum p-5 sm:p-6">
        <p className="text-[0.67rem] font-bold tracking-[0.12em] text-teal-dark uppercase">Explainable by design</p>
        <h4 className="mt-4 font-heading text-xl font-bold tracking-[-0.025em] text-navy">A forecast managers can investigate.</h4>
        <ul className="mt-5 space-y-4 text-xs leading-6 text-slate-600">
          <li><strong className="text-navy">Timing:</strong> upcoming requirement and review dates.</li>
          <li><strong className="text-navy">Dependencies:</strong> related duties, assignments and availability.</li>
          <li><strong className="text-navy">Assumptions:</strong> applicable requirements and available information.</li>
        </ul>
      </div>
    </div>
  );
}

function OperationsView() {
  const locations = [
    { name: "Northampton", assignments: 12, available: "2 suitable cover options", width: "80%" },
    { name: "Wellingborough", assignments: 8, available: "Review skill mix", width: "53%" },
    { name: "Kettering", assignments: 4, available: "1 suitable cover option", width: "27%" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_.72fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h4 className="text-xs font-bold text-navy">Potentially affected assignments by location</h4>
        <div className="mt-6 space-y-6">
          {locations.map((location) => (
            <div key={location.name}>
              <div className="flex items-center justify-between gap-3 text-xs"><span className="font-bold text-navy">{location.name}</span><span className="text-slate-600">{location.assignments} assignments</span></div>
              <div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-navy-light" style={{ width: location.width }} /></div>
              <p className="mt-2 text-[0.65rem] text-teal-dark">{location.available}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[0.67rem] font-bold tracking-[0.12em] text-slate-600 uppercase">Connected record</p>
        <h4 className="mt-3 font-heading text-lg font-bold text-navy">Moving and handling review</h4>
        <dl className="mt-5 space-y-4 text-xs">
          {[["Review horizon", "5 days"], ["Planned duties", "5 assignments"], ["Location", "Northampton"], ["Responsible owner", "Training Lead"]].map(([term, detail]) => <div key={term} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3"><dt className="text-slate-600">{term}</dt><dd className="text-right font-semibold text-navy">{detail}</dd></div>)}
        </dl>
        <p className="mt-4 text-[0.65rem] leading-5 text-slate-600">Authorised managers remain responsible for eligibility and deployment decisions.</p>
      </div>
    </div>
  );
}

function FinancialView() {
  return (
    <>
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950"><strong>Scenario only:</strong> illustrative exposure is not confirmed expenditure or verified savings.</div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4">
        <Metric label="Gross exposure" value="£1,920" note="24 assignments × £80" />
        <Metric label="Assumed mitigation" value="50%" note="Configurable scenario" />
        <Metric label="Residual exposure" value="£960" note="After assumed mitigation" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="text-xs font-bold text-navy">Transparent assumptions</h4>
          <dl className="mt-4 space-y-3 text-xs">
            {[["Potentially affected assignments", "24"], ["Additional cover cost / assignment", "£80"], ["Assumed mitigation", "50%"]].map(([term, value]) => <div key={term} className="flex justify-between gap-4 border-b border-slate-100 pb-3"><dt className="text-slate-600">{term}</dt><dd className="font-bold text-navy">{value}</dd></div>)}
          </dl>
        </div>
        <div className="rounded-xl bg-navy p-5 text-white">
          <h4 className="text-xs font-bold">Compare preventive options</h4>
          <p className="mt-3 text-xs leading-6 text-slate-300">Managers can investigate the model, change assumptions and assess options without treating estimates as financial outcomes.</p>
          <div className="mt-5 flex items-end gap-2" aria-hidden="true">
            {[42, 65, 52, 78, 45, 30].map((height, index) => <span key={index} className="w-full rounded-t bg-teal/70" style={{ height: `${height}px` }} />)}
          </div>
        </div>
      </div>
    </>
  );
}

export function ProductShowcase() {
  const [active, setActive] = useState<ViewId>("executive");
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const selected = views.find((view) => view.id === active) ?? views[0];

  const selectRelative = (index: number) => {
    const next = (index + views.length) % views.length;
    setActive(views[next].id);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="mt-12 grid min-w-0 gap-6 lg:grid-cols-[.32fr_.68fr] lg:gap-8">
      <div className="min-w-0" data-motion="slide-left">
        <div role="tablist" aria-label="Product concept views" className="no-scrollbar flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {views.map((view, index) => {
            const Icon = view.icon;
            const selectedTab = active === view.id;
            return (
              <button
                key={view.id}
                ref={(element) => { tabsRef.current[index] = element; }}
                type="button"
                role="tab"
                id={`${id}-${view.id}-tab`}
                aria-selected={selectedTab}
                aria-controls={`${id}-${view.id}-panel`}
                tabIndex={selectedTab ? 0 : -1}
                onClick={() => setActive(view.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); selectRelative(index + 1); }
                  if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); selectRelative(index - 1); }
                  if (event.key === "Home") { event.preventDefault(); selectRelative(0); }
                  if (event.key === "End") { event.preventDefault(); selectRelative(views.length - 1); }
                }}
                className={cn(
                  "flex min-w-max items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-bold transition-colors lg:w-full lg:min-w-0 lg:px-5 lg:py-4",
                  selectedTab ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-slate-600 hover:border-teal/40 hover:text-navy",
                )}
              >
                <Icon aria-hidden="true" className={cn("size-4 shrink-0", selectedTab ? "text-mint" : "text-teal-dark")} />
                {view.label}
              </button>
            );
          })}
        </div>
        <p className="mt-5 hidden max-w-xs text-sm leading-7 text-slate-600 lg:block">{selected.description}</p>
        <div className="mt-5 hidden items-center gap-2 text-[0.67rem] font-bold tracking-[0.1em] text-teal-dark uppercase lg:flex"><span className="size-1.5 rounded-full bg-teal" /> Interactive product concept</div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-platinum p-2.5 soft-shadow sm:p-3" data-motion="slide-right">
        <div className="rounded-xl border border-slate-200 bg-cloud p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div><p className="text-[0.62rem] font-bold tracking-[0.12em] text-slate-600 uppercase">DXPRESS Intelligence</p><h3 className="mt-1 font-heading text-lg font-bold tracking-[-0.025em] text-navy">{selected.label}</h3></div>
            <span className="rounded-full border border-teal/20 bg-teal/[0.07] px-2.5 py-1 text-[0.55rem] font-bold text-teal-dark">Fictional data</span>
          </div>
          <div
            key={active}
            role="tabpanel"
            id={`${id}-${active}-panel`}
            aria-labelledby={`${id}-${active}-tab`}
            className="animate-[panel-in_240ms_ease-out]"
          >
            {active === "executive" ? <ExecutiveView /> : null}
            {active === "forecast" ? <ForecastView /> : null}
            {active === "operations" ? <OperationsView /> : null}
            {active === "financial" ? <FinancialView /> : null}
          </div>
          <p className="mt-5 border-t border-slate-200 pt-4 text-center text-[0.6rem] font-medium tracking-[0.04em] text-slate-600">Conceptual interface · Fictional information · Simulated workflows</p>
        </div>
      </div>
    </div>
  );
}
