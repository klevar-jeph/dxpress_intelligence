import { CalendarClock, Check, HeartHandshake, MapPin, UserCheck } from "lucide-react";
import { careScenario } from "@/content/industries";
import { Badge } from "@/components/ui/badge";

const icons = [CalendarClock, MapPin, UserCheck, Check];

export function CareRiskScenario({ hero = true }: { hero?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[35rem]" {...(hero ? { "data-hero-visual": "" } : { "data-motion": "scale" })}>
      <div className="rounded-2xl border border-white/15 bg-white/10 p-2.5 product-shadow">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5"><span className="flex size-8 items-center justify-center rounded-lg bg-teal/10"><HeartHandshake aria-hidden="true" className="size-4 text-teal-dark" /></span><div><p className="text-xs font-bold text-navy">Care delivery risk view</p><p className="text-[0.56rem] text-slate-600">Fictional domiciliary care provider</p></div></div>
            <Badge className="hidden px-2 py-1 text-[0.5rem] sm:inline-flex">Illustrative</Badge>
          </div>
          <div className="bg-cloud p-4 sm:p-5">
            <div className="rounded-lg bg-navy p-4 text-white"><p className="text-[0.58rem] font-bold tracking-[0.12em] text-mint uppercase">Practical example</p><p className="mt-2 text-xs leading-6 text-slate-300">How an approaching training requirement could be investigated alongside future care assignments and available cover.</p></div>
            <ol className="mt-3 space-y-2.5">
              {careScenario.map((step, index) => {
                const Icon = icons[index];
                return <li key={step.title} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3.5"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-teal/10"><Icon aria-hidden="true" className="size-4 text-teal-dark" /></span><div className="min-w-0 flex-1"><p className="text-[0.55rem] text-slate-600">{step.title}</p><p className="mt-0.5 text-xs font-bold text-navy">{step.value}</p><p className="mt-0.5 text-[0.5rem] text-slate-600">{step.note}</p></div><span className="font-heading text-[0.6rem] font-bold text-slate-600">0{index + 1}</span></li>;
              })}
            </ol>
            <p className="mt-3 text-[0.55rem] leading-5 text-slate-600">Illustrative scenario only. No patient information, real workforce records or regulatory assessment is used.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
