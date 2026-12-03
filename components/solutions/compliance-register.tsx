import { AlertTriangle, Check, ChevronRight, FileCheck2, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const records = [
  { name: "Sarah Mitchell", detail: "Moving and handling · Northampton", date: "5 days", status: "Review due" },
  { name: "James Wilson", detail: "DBS Update Service · Wellingborough", date: "8 days", status: "Review due" },
  { name: "Olivia Clarke", detail: "Competency assessment · Northampton", date: "Verified", status: "Evidence verified" },
];

export function ComplianceRegister() {
  return (
    <div className="relative mx-auto w-full max-w-[35rem]" data-hero-visual>
      <div className="rounded-2xl border border-white/15 bg-white/10 p-2.5 product-shadow">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5"><span className="flex size-8 items-center justify-center rounded-lg bg-teal/10"><FileCheck2 aria-hidden="true" className="size-4 text-teal-dark" /></span><div><p className="text-xs font-bold text-navy">Workforce register</p><p className="text-[0.56rem] text-slate-600">Compliance intelligence</p></div></div>
            <Badge className="hidden px-2 py-1 text-[0.5rem] sm:inline-flex">Concept</Badge>
          </div>
          <div className="bg-cloud p-4 sm:p-5">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600"><Search aria-hidden="true" className="size-3.5" />Search workforce records</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[["Workforce records", "128"], ["Approaching review", "08"], ["Missing evidence", "03"]].map(([label, value]) => <div key={label} className="rounded-lg border border-slate-200 bg-white p-3"><p className="text-[0.5rem] leading-4 text-slate-600">{label}</p><p className="mt-1 font-heading text-xl font-bold text-navy">{value}</p></div>)}
            </div>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-3"><p className="text-[0.65rem] font-bold text-navy">Priority records</p><p className="text-[0.55rem] text-slate-600">30-day horizon</p></div>
              <ul className="divide-y divide-slate-100">
                {records.map((record) => {
                  const verified = record.status === "Evidence verified";
                  return (
                    <li key={record.name} className="flex items-center gap-3 px-3.5 py-3.5">
                      <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${verified ? "bg-teal/10" : "bg-amber-50"}`}>{verified ? <Check aria-hidden="true" className="size-3.5 text-teal-dark" /> : <AlertTriangle aria-hidden="true" className="size-3.5 text-amber-700" />}</span>
                      <div className="min-w-0 flex-1"><p className="truncate text-[0.64rem] font-bold text-navy">{record.name}</p><p className="mt-1 truncate text-[0.53rem] text-slate-600">{record.detail}</p></div>
                      <div className="text-right"><p className={`text-[0.56rem] font-bold ${verified ? "text-teal-dark" : "text-amber-800"}`}>{record.date}</p><p className="mt-1 hidden text-[0.48rem] text-slate-600 sm:block">{record.status}</p></div>
                      <ChevronRight aria-hidden="true" className="size-3 text-slate-300" />
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-3 flex items-start gap-2.5 rounded-lg bg-navy p-3.5 text-white"><span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-mint" /><p className="text-[0.59rem] leading-5 text-slate-300"><strong className="text-white">Next action:</strong> review upcoming requirements and connect each concern with an authorised owner.</p></div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.62rem] font-medium tracking-[0.06em] text-slate-400">Conceptual interface · All people and records shown are fictional</p>
    </div>
  );
}
