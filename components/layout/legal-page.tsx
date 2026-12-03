import { AlertTriangle, FileText } from "lucide-react";
import { Breadcrumbs, type Breadcrumb } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export function LegalPage({
  title,
  titleLines,
  summary,
  breadcrumbs,
  children,
}: Readonly<{
  title: string;
  titleLines: string[];
  summary: string;
  breadcrumbs: Breadcrumb[];
  children: React.ReactNode;
}>) {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-20 pt-32 text-white sm:pt-36">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-14 max-w-4xl">
            <Badge variant="dark">Pre-publication draft</Badge>
            <h1 className="mt-7 font-heading text-[clamp(2.7rem,5vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.052em]" aria-label={title}>
              {titleLines.map((line, index) => <span key={line} className={`mask-line ${index > 0 ? "text-mint" : ""}`}><span data-hero-mask>{line}</span></span>)}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300" data-hero-fade>{summary}</p>
          </div>
        </div>
      </section>

      <div className="bg-amber-50 py-6">
        <div className="shell flex gap-3 rounded-xl border border-amber-200 bg-white p-4 text-sm leading-7 text-amber-950" role="note" data-reveal>
          <AlertTriangle aria-hidden="true" className="mt-1 size-5 shrink-0 text-amber-700" />
          <p><strong>Founder approval required before publication.</strong> This draft must be reviewed with verified company details and legal advice. Do not treat it as a completed legal notice.</p>
        </div>
      </div>

      <article className="section-pad bg-white">
        <div className="shell max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-bold tracking-[0.1em] text-teal-dark uppercase" data-motion="fade"><FileText aria-hidden="true" className="size-4" />DXPRESS Intelligence legal information</div>
          <div className="mt-8 space-y-7 text-[1.03rem] leading-8 text-slate-body" data-reveal>{children}</div>
        </div>
      </article>
    </>
  );
}
