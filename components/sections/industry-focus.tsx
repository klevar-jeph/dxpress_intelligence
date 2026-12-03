import { Check, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function IndustryFocus() {
  return (
    <section id="industry-focus" className="section-pad scroll-mt-24 overflow-hidden bg-platinum">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 min-h-[28rem] lg:order-1" data-motion="clip">
          <div className="absolute inset-0 rounded-[2rem] bg-navy" />
          <div className="hero-grid absolute inset-0 rounded-[2rem] opacity-70" aria-hidden="true" />
          <div className="relative flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-[2rem] p-6 text-white sm:p-9">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-teal"><HeartHandshake aria-hidden="true" className="size-5 text-navy-deep" /></span><div><p className="text-xs font-bold">Domiciliary care</p><p className="text-[0.6rem] text-slate-400">Workforce readiness network</p></div></div>
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.53rem] font-bold text-slate-300">ILLUSTRATIVE</span>
            </div>

            <div className="relative my-8 h-52" data-parallax="5">
              <svg viewBox="0 0 480 220" className="absolute inset-0 size-full" aria-hidden="true">
                <path d="M69 150C128 134 118 69 199 76C275 83 278 150 348 128C385 116 395 76 426 58" fill="none" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 7" opacity=".8" />
                <path d="M67 150C160 185 254 194 349 128" fill="none" stroke="#527089" strokeWidth="1.5" opacity=".7" />
              </svg>
              <div className="absolute left-[4%] top-[57%]"><span className="flex size-11 items-center justify-center rounded-full border-4 border-navy bg-teal text-navy-deep shadow-[0_0_0_1px_rgba(94,234,212,.3)]"><Users aria-hidden="true" className="size-4" /></span><p className="mt-2 text-[0.58rem] font-semibold text-slate-300">Workforce</p></div>
              <div className="absolute left-[38%] top-[19%]"><span className="flex size-11 items-center justify-center rounded-full border-4 border-navy bg-white text-navy shadow-[0_0_0_1px_rgba(255,255,255,.2)]"><ShieldCheck aria-hidden="true" className="size-4" /></span><p className="mt-2 text-[0.58rem] font-semibold text-slate-300">Readiness</p></div>
              <div className="absolute right-[3%] top-[10%]"><span className="flex size-11 items-center justify-center rounded-full border-4 border-navy bg-mint text-navy-deep shadow-[0_0_0_1px_rgba(94,234,212,.3)]"><MapPin aria-hidden="true" className="size-4" /></span><p className="mt-2 text-[0.58rem] font-semibold text-slate-300">Care delivery</p></div>
              <div className="absolute bottom-0 right-[19%] rounded-lg border border-white/10 bg-white/[0.07] px-3 py-2 text-[0.58rem] text-slate-300"><span className="mr-2 inline-block size-1.5 rounded-full bg-mint" />Dependencies connected</div>
            </div>

            <div className="grid grid-cols-2 gap-3" data-parallax="2">
              <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4"><p className="text-[0.58rem] text-slate-400">Planned assignments</p><p className="mt-1 font-heading text-xl font-bold">Visible</p></div>
              <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4"><p className="flex items-center gap-1.5 text-[0.58rem] text-slate-400"><Check aria-hidden="true" className="size-3 text-mint" />Evidence oversight</p><p className="mt-1 font-heading text-xl font-bold">Connected</p></div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-teal-dark" data-motion="fade">Initial industry focus</p>
          <h2 className="mt-5 font-heading text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.06] font-semibold tracking-[-0.045em] text-balance text-navy" data-motion-mask><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>Built around</span></span><span className="mask-line" data-motion-mask-line><span data-motion-mask-content>regulated organisations</span></span></h2>
          <p className="mt-6 text-[1.05rem] leading-8 text-slate-body" data-motion="fade-up" data-motion-delay="0.14">Our initial focus is independent domiciliary care providers in England. Our longer-term vision is to support regulated and workforce-intensive organisations across multiple industries.</p>
          <div className="mt-7 border-l-2 border-teal pl-5 text-sm leading-7 text-slate-600" data-motion="slide-right">
            <p>Future industry opportunities are part of the development vision, not currently available sector products.</p>
          </div>
          <div data-motion="fade-up" data-motion-delay="0.2"><ButtonLink href="/industries" variant="navy" className="mt-8">Discover Our Industry Focus</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}
