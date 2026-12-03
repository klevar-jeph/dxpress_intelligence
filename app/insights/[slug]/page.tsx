import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpenCheck, ShieldAlert } from "lucide-react";
import { articles, getArticle, getRelatedArticles } from "@/content/articles";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DiscoverySection } from "@/components/sections/supporting-sections";
import { ButtonLink } from "@/components/ui/button-link";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return createPageMetadata({ title: article.title, description: article.excerpt, path: `/insights/${slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = getRelatedArticles(slug);

  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy pb-20 pt-32 text-white sm:pt-36">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-80 -top-64 size-[50rem]" aria-hidden="true" data-parallax="4" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
          <div className="mt-14 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3" data-hero-fade>
              <span className="rounded-full border border-teal/25 bg-teal/10 px-3 py-1.5 text-[0.62rem] font-bold text-mint uppercase">{article.category}</span>
              {article.reviewRequired ? <span className="flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-[0.62rem] font-bold text-amber-100 uppercase"><ShieldAlert aria-hidden="true" className="size-3" />Editorial review pending</span> : null}
            </div>
            <h1 className="mt-7 font-heading text-[clamp(2.65rem,5vw,4.55rem)] leading-[1.03] font-semibold tracking-[-0.052em] text-balance">
              <span className="mask-line"><span data-hero-mask>{article.title}</span></span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300" data-hero-fade>{article.excerpt}</p>
          </div>
        </div>
      </section>

      <article className="section-pad bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,44rem)_18rem] lg:justify-center lg:gap-16">
          <div className="max-w-3xl">
            {article.sections.map((section, index) => (
              <section key={section.heading ?? `section-${index}`} className={index > 0 ? "mt-12 border-t border-slate-100 pt-10" : undefined} data-reveal>
                {section.heading ? <h2 className="font-heading text-2xl font-bold leading-9 tracking-[-0.025em] text-navy">{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-[1.05rem] leading-8 text-slate-body">{paragraph}</p>)}
                {section.link ? (
                  <a
                    href={section.link.href}
                    target={section.link.external ? "_blank" : undefined}
                    rel={section.link.external ? "noreferrer" : undefined}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-dark underline decoration-2 underline-offset-4"
                  >
                    {section.link.label}
                    {section.link.external ? <ArrowUpRight aria-hidden="true" className="size-4" /> : null}
                  </a>
                ) : null}
              </section>
            ))}

            <div className="mt-12 rounded-2xl bg-navy p-7 text-white sm:p-9" data-motion="scale">
              <p className="eyebrow text-mint">Next step</p>
              <h2 className="mt-5 max-w-xl font-heading text-2xl font-bold">{article.cta.label}</h2>
              <ButtonLink href={article.cta.href} className="mt-7">{article.cta.label}</ButtonLink>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-platinum p-6" data-motion="slide-right">
            <BookOpenCheck aria-hidden="true" className="size-5 text-teal-dark" />
            <h2 className="mt-4 font-heading text-lg font-bold text-navy">Related content</h2>
            <ul className="mt-5 space-y-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/insights/${item.slug}`} className="block text-sm leading-6 text-slate-600 transition-colors hover:text-navy">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <DiscoverySection id="article-conversation" />
    </>
  );
}
