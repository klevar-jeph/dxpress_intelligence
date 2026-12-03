import { Calculator, Check, ClipboardCheck, FileCheck2, Fingerprint, Network, Radar, ShieldCheck } from "lucide-react";
import type { SolutionVisualKind } from "@/content/solutions";
import { ComplianceRegister } from "@/components/solutions/compliance-register";
import { Badge } from "@/components/ui/badge";

const config = {
  predictive: { title: "Predictive risk command centre", subtitle: "Forward planning horizons", icon: Radar },
  operational: { title: "Operational impact centre", subtitle: "Assignments and dependencies", icon: Network },
  financial: { title: "Financial exposure centre", subtitle: "Transparent scenario modelling", icon: Calculator },
  credentials: { title: "Digital workforce passport", subtitle: "Individual credential view", icon: Fingerprint },
  evidence: { title: "Training and evidence portal", subtitle: "Employee and manager workflow", icon: FileCheck2 },
  inspection: { title: "Inspection readiness centre", subtitle: "Internal evidence oversight", icon: ShieldCheck },
  preventive: { title: "Preventive action centre", subtitle: "Ownership and verification", icon: ClipboardCheck },
} as const;

function PanelShell({ kind, children }: { kind: keyof typeof config; children: React.ReactNode }) {
  const item = config[kind];
  const Icon = item.icon;
  return (
    <div className="relative mx-auto w-full max-w-[35rem]" data-hero-visual>
      <div className="rounded-2xl border border-white/15 bg-white/10 p-2.5 product-shadow">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-teal/10"><Icon aria-hidden="true" className="size-4 text-teal-dark" /></span>
              <div><p className="text-xs font-bold text-navy">{item.title}</p><p className="text-[0.56rem] text-slate-600">{item.subtitle}</p></div>
            </div>
            <Badge className="hidden px-2 py-1 text-[0.5rem] sm:inline-flex">Concept</Badge>
          </div>
          <div className="bg-cloud p-4 sm:p-5">{children}</div>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.62rem] font-medium tracking-[0.06em] text-slate-400">Conceptual interface · Fictional information · Simulated workflow</p>
    </div>
  );
}

function Metrics({ items }: { items: Array<[string, string, string]> }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map(([label, value, note]) => (
        <div key={label} className="rounded-lg border border-slate-200 bg-white p-3">
          <p className="text-[0.5rem] leading-4 text-slate-600">{label}</p>
          <p className="mt-1 font-heading text-xl font-bold text-navy">{value}</p>
          <p className="mt-0.5 text-[0.48rem] text-slate-600">{note}</p>
        </div>
      ))}
    </div>
  );
}

function PredictiveBody() {
  return (
    <>
      <Metrics items={[["30-day concerns", "08", "Immediate"], ["60-day concerns", "14", "Plan"], ["90-day concerns", "21", "Forward"]]} />
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between"><p className="text-[0.65rem] font-bold text-navy">Planning horizon</p><p className="text-[0.55rem] text-slate-600">Illustrative requirements</p></div>
        <div className="mt-5 flex h-32 items-end gap-4">
          {[["30", "34%"], ["60", "62%"], ["90", "91%"]].map(([label, height]) => <div key={label} className="flex flex-1 flex-col items-center gap-2"><div className="flex h-24 w-full items-end rounded-md bg-slate-100 p-1"><div className="w-full rounded-sm bg-teal" style={{ height }} /></div><span className="text-[0.55rem] font-semibold text-slate-600">{label} days</span></div>)}
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-navy p-3.5 text-xs leading-5 text-slate-300"><strong className="text-mint">Visible assumptions:</strong> review dates, applicable requirements and operational dependencies.</div>
    </>
  );
}

function OperationalBody() {
  const rows = [["Northampton", "12 assignments", "80%"], ["Wellingborough", "8 assignments", "53%"], ["Kettering", "4 assignments", "27%"]];
  return (
    <>
      <Metrics items={[["Assignments", "24", "Potentially affected"], ["Locations", "03", "In review"], ["Cover options", "03", "To investigate"]]} />
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-[0.65rem] font-bold text-navy">Potential impact by location</p>
        <div className="mt-4 space-y-4">{rows.map(([location, value, width]) => <div key={location}><div className="flex justify-between text-[0.58rem]"><span className="font-semibold text-navy">{location}</span><span className="text-slate-600">{value}</span></div><div className="mt-1.5 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal" style={{ width }} /></div></div>)}</div>
      </div>
      <div className="mt-3 rounded-lg bg-navy p-3.5 text-xs leading-5 text-slate-300"><strong className="text-mint">Human decision:</strong> managers review eligibility, suitability and alternative arrangements.</div>
    </>
  );
}

function FinancialBody() {
  return (
    <>
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[0.57rem] leading-4 text-amber-950">Scenario only · Not confirmed expenditure or verified savings</div>
      <div className="mt-3"><Metrics items={[["Gross exposure", "£1,920", "24 × £80"], ["Mitigation", "50%", "Assumed"], ["Residual", "£960", "Scenario"]]} /></div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-[0.65rem] font-bold text-navy">Transparent assumptions</p>
        <dl className="mt-3 space-y-2.5 text-[0.58rem]">{[["Affected assignments", "24"], ["Additional cover / assignment", "£80"], ["Assumed mitigation", "50%"]].map(([term, value]) => <div key={term} className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-600">{term}</dt><dd className="font-bold text-navy">{value}</dd></div>)}</dl>
      </div>
    </>
  );
}

function CredentialsBody() {
  return (
    <>
      <div className="rounded-lg bg-navy p-4 text-white"><div className="flex items-center justify-between"><div><p className="text-[0.56rem] text-slate-400">Fictional worker</p><p className="mt-1 font-heading text-lg font-bold">Alex Morgan</p><p className="text-[0.55rem] text-slate-400">DXP-1042 · Care worker</p></div><Fingerprint aria-hidden="true" className="size-8 text-mint" /></div></div>
      <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {[["Moving and handling", "Review in 12 days"], ["Medication competency", "Evidence verified"], ["Right-to-work follow-up", "Manager review"], ["Safeguarding refresher", "Review in 43 days"]].map(([credential, status], index) => <div key={credential} className="flex items-center gap-3 border-b border-slate-100 px-3.5 py-3 last:border-0"><span className={`flex size-6 items-center justify-center rounded-full ${index === 1 ? "bg-teal/10" : "bg-slate-100"}`}>{index === 1 ? <Check aria-hidden="true" className="size-3 text-teal-dark" /> : <span className="size-1.5 rounded-full bg-slate-400" />}</span><div className="min-w-0 flex-1"><p className="truncate text-[0.61rem] font-bold text-navy">{credential}</p><p className="mt-0.5 text-[0.52rem] text-slate-600">{status}</p></div></div>)}
      </div>
      <p className="mt-3 text-[0.55rem] leading-5 text-slate-600">Future portability requires separate legal, technical and verification assessment.</p>
    </>
  );
}

function EvidenceBody() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2"><div className="rounded-lg bg-navy p-3.5 text-white"><p className="text-[0.55rem] text-slate-400">Employee view</p><p className="mt-1 text-xs font-bold">2 outstanding actions</p></div><div className="rounded-lg bg-white border border-slate-200 p-3.5"><p className="text-[0.55rem] text-slate-600">Manager view</p><p className="mt-1 text-xs font-bold text-navy">1 review waiting</p></div></div>
      <ol className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
        {[["Training requirement", "Visible to employee"], ["Fictional evidence", "Submitted for review"], ["Authorised decision", "Required before closure"]].map(([title, status], index) => <li key={title} className="relative flex gap-3 pb-4 last:pb-0">{index < 2 ? <span className="absolute bottom-0 left-[0.65rem] top-6 w-px bg-slate-200" /> : null}<span className="relative z-10 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-[0.5rem] font-bold text-teal-dark">{index + 1}</span><div><p className="text-[0.61rem] font-bold text-navy">{title}</p><p className="mt-0.5 text-[0.52rem] text-slate-600">{status}</p></div></li>)}
      </ol>
      <p className="mt-3 text-[0.55rem] leading-5 text-slate-600">Role switching and evidence submission are simulated. No real documents are enabled.</p>
    </>
  );
}

function InspectionBody() {
  return (
    <>
      <div className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-lg border border-slate-200 bg-white p-4">
        <svg viewBox="0 0 70 70" className="size-16" role="img" aria-label="Illustrative 79 percent evidence coverage"><circle cx="35" cy="35" r="27" fill="none" stroke="#E2E8F0" strokeWidth="7" /><circle cx="35" cy="35" r="27" fill="none" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" strokeDasharray="169.65" strokeDashoffset="35.6" transform="rotate(-90 35 35)" /><text x="35" y="39" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0B1F33">79%</text></svg>
        <div><p className="text-xs font-bold text-navy">Internal evidence coverage</p><p className="mt-1 text-[0.56rem] leading-4 text-slate-600">11 of 14 fictional items verified. Internal measure only.</p></div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4"><p className="text-[0.65rem] font-bold text-navy">Illustrative requirement mapping</p><div className="mt-3 space-y-3">{[["Regulation 17", "4 of 5 verified", "80%"], ["Regulation 18", "4 of 5 verified", "80%"], ["Regulation 19", "3 of 4 verified", "75%"]].map(([reg, status, width]) => <div key={reg}><div className="flex justify-between text-[0.55rem]"><span className="font-semibold text-navy">{reg}</span><span className="text-slate-600">{status}</span></div><div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal" style={{ width }} /></div></div>)}</div></div>
      <p className="mt-3 text-[0.55rem] leading-5 text-slate-600">Not an exhaustive CQC checklist, official rating or guarantee of compliance.</p>
    </>
  );
}

function PreventiveBody() {
  const actions = [["Training review", "Training Lead", "Due in 3 days"], ["Evidence follow-up", "Compliance Lead", "Pending review"], ["Cover assessment", "Operations Lead", "Due tomorrow"]];
  return (
    <>
      <Metrics items={[["Open actions", "08", "Owners assigned"], ["Pending review", "03", "Evidence needed"], ["Closed", "12", "Decisions recorded"]]} />
      <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white"><div className="border-b border-slate-100 px-3.5 py-3 text-[0.65rem] font-bold text-navy">Priority actions</div>{actions.map(([action, owner, status], index) => <div key={action} className="flex items-center gap-3 border-b border-slate-100 px-3.5 py-3 last:border-0"><span className={`flex size-6 items-center justify-center rounded-full ${index === 1 ? "bg-amber-50" : "bg-teal/10"}`}>{index === 1 ? <span className="size-1.5 rounded-full bg-amber-600" /> : <Check aria-hidden="true" className="size-3 text-teal-dark" />}</span><div className="min-w-0 flex-1"><p className="truncate text-[0.61rem] font-bold text-navy">{action}</p><p className="mt-0.5 text-[0.52rem] text-slate-600">{owner}</p></div><span className="text-[0.52rem] font-semibold text-slate-600">{status}</span></div>)}</div>
      <div className="mt-3 rounded-lg bg-navy p-3.5 text-xs leading-5 text-slate-300"><strong className="text-mint">Closure control:</strong> supporting evidence and an authorised decision are required.</div>
    </>
  );
}

export function SolutionHeroVisual({ kind }: { kind: SolutionVisualKind }) {
  if (kind === "compliance") return <ComplianceRegister />;
  return (
    <PanelShell kind={kind}>
      {kind === "predictive" ? <PredictiveBody /> : null}
      {kind === "operational" ? <OperationalBody /> : null}
      {kind === "financial" ? <FinancialBody /> : null}
      {kind === "credentials" ? <CredentialsBody /> : null}
      {kind === "evidence" ? <EvidenceBody /> : null}
      {kind === "inspection" ? <InspectionBody /> : null}
      {kind === "preventive" ? <PreventiveBody /> : null}
    </PanelShell>
  );
}
