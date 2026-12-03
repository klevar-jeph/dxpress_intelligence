import { createPageMetadata } from "@/lib/seo/metadata";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata = createPageMetadata({
  title: "Page Not Found",
  description: "We couldn’t find that page.",
  path: "/404",
});

export default function ExplicitNotFoundPage() {
  return (
    <section className="dark-surface flex min-h-[75vh] items-center bg-navy pb-20 pt-36 text-white">
      <div className="shell">
        <p className="eyebrow text-mint">404 · Page not found</p>
        <h1 className="mt-6 max-w-3xl font-heading text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.05em]">We couldn’t find that page.</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">The page may have moved or is no longer available.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Return to Homepage</ButtonLink>
          <ButtonLink href="/solutions" variant="secondary">Explore Our Solutions</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
