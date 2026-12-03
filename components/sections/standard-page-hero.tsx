import { Breadcrumbs, type Breadcrumb } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export function StandardPageHero({
  breadcrumbs,
  badge,
  title,
  titleLines,
  summary,
  actions,
  children,
}: Readonly<{
  breadcrumbs: Breadcrumb[];
  badge: string;
  title: string;
  titleLines: string[];
  summary: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}>) {
  return (
    <section className="dark-surface relative overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
      <div className="shell relative">
        <Breadcrumbs items={breadcrumbs} />
        <div className={children ? "mt-12 grid items-center gap-14 lg:grid-cols-[1fr_.8fr]" : "mt-14 max-w-4xl"}>
          <div className="max-w-3xl">
            <Badge variant="dark">{badge}</Badge>
            <h1 className="mt-7 font-heading text-[clamp(2.9rem,5.2vw,4.85rem)] leading-[1.02] font-semibold tracking-[-0.052em] text-balance" aria-label={title}>
              {titleLines.map((line, index) => (
                <span key={line} className={`mask-line ${index > 0 ? "text-mint" : ""}`}><span data-hero-mask>{line}</span></span>
              ))}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300" data-hero-fade>{summary}</p>
            {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-fade>{actions}</div> : null}
          </div>
          {children ? <div>{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
