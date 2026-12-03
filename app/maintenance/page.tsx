import { createPageMetadata } from "@/lib/seo/metadata";
import { Building2, Clock3 } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Website Maintenance",
  description: "The DXPRESS Intelligence website is temporarily unavailable while maintenance is carried out.",
  path: "/maintenance",
});

export default function MaintenancePage() {
  return (
    <section className="dark-surface flex min-h-screen items-center bg-navy py-20 text-white">
      <div className="shell max-w-3xl">
        <div className="flex items-center gap-3"><Clock3 aria-hidden="true" className="size-6 text-mint" /><p className="text-xs font-bold tracking-[0.14em] text-mint uppercase">Scheduled maintenance</p></div>
        <h1 className="mt-7 font-heading text-[clamp(2.75rem,6vw,5rem)] leading-[1.03] font-semibold tracking-[-0.05em]"><span className="mask-line"><span>We’re making improvements.</span></span></h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300">The DXPRESS Intelligence website is temporarily unavailable while we carry out maintenance. Please check back shortly. Thank you for your patience.</p>
        <div className="mt-9 flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.05] p-5 text-sm text-slate-300"><Building2 aria-hidden="true" className="size-5 text-mint" />DXPRESS Intelligence is a technology initiative under DXPRESS LIMITED.</div>
      </div>
    </section>
  );
}
