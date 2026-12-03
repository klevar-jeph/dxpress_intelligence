import { Container } from "@/components/layout/container";
import { HeroIntelligence } from "@/components/platform/hero-intelligence";
import { ButtonLink } from "@/components/ui/button-link";

export function HomeHero() {
  return (
    <section className="dark-surface relative isolate overflow-hidden bg-navy pb-24 pt-32 text-white sm:pt-36 lg:flex lg:min-h-[54rem] lg:items-center lg:pb-28 lg:pt-32">
      <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div className="hero-glow absolute -right-[15%] -top-[10%] -z-10 size-[55rem]" aria-hidden="true" data-parallax="4" />
      <div className="absolute bottom-0 left-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-teal/40 to-transparent" aria-hidden="true" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-12 xl:gap-16">
          <div className="max-w-2xl">
            <p className="eyebrow text-mint" data-hero-fade>Workforce Risk Intelligence &amp; Operational Assurance</p>
            <h1 className="mt-7 font-heading text-[clamp(3rem,5.1vw,4.5rem)] leading-[0.99] font-semibold tracking-[-0.055em]">
              <span className="mask-line"><span data-hero-mask>See workforce risks</span></span>
              <span className="mask-line"><span data-hero-mask>before they become</span></span>
              <span className="mask-line text-mint"><span data-hero-mask>business problems.</span></span>
            </h1>
            <p className="mt-7 max-w-xl text-[1.02rem] leading-8 text-slate-300 sm:text-[1.09rem]" data-hero-fade>
              DXPRESS Intelligence is developing technology that connects workforce compliance, operational risk and management assurance, helping organisations identify emerging concerns and take preventive action.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-fade>
              <ButtonLink href="#discovery-call">Book a Discovery Call</ButtonLink>
              <ButtonLink href="#platform" variant="secondary">Explore the Platform</ButtonLink>
            </div>
            <div className="mt-9 flex items-start gap-3 border-l border-teal/60 pl-4 text-xs leading-6 text-slate-400" data-hero-fade>
              <p><span className="font-semibold text-slate-200">Initial focus</span><br />Independent domiciliary care providers in England</p>
            </div>
          </div>
          <HeroIntelligence />
        </div>
      </Container>
    </section>
  );
}
