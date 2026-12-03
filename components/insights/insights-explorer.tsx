"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { articleCategories, articles, type Article, type ArticleCategory } from "@/content/articles";
import { cn } from "@/lib/utils";

type Filter = ArticleCategory | "All";

export function InsightsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");

  const filtered = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const haystack = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase();
      return matchesCategory && (normalisedQuery.length === 0 || haystack.includes(normalisedQuery));
    });
  }, [category, query]);

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" data-reveal>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="insights-search" className="text-xs font-bold tracking-[0.1em] text-slate-600 uppercase">Search insights</label>
            <div className="relative mt-2">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
              <input
                id="insights-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, topic or category"
                className="h-12 w-full rounded-lg border border-slate-200 bg-platinum pl-10 pr-4 text-sm text-navy placeholder:text-slate-500 focus:border-teal focus:outline-none"
              />
            </div>
          </div>
          <fieldset className="min-w-0">
            <legend className="text-xs font-bold tracking-[0.1em] text-slate-600 uppercase">Filter by category</legend>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Insight categories">
              {(["All", ...articleCategories] as Filter[]).map((item) => {
                const selected = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(item)}
                    className={cn(
                      "min-h-10 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors",
                      selected ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-slate-600 hover:border-teal/40 hover:text-navy",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"} available
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-platinum p-8 text-center" data-reveal>
          <p className="text-base font-bold text-navy">We couldn’t find any matching resources. Try a different search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 text-sm font-bold text-teal-dark underline decoration-2 underline-offset-4"
          >
            Clear search and filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2" data-reveal-group>
          {filtered.map((article) => <InsightCard key={article.slug} article={article} featured={Boolean(article.featured) && category === "All" && query.trim().length === 0} />)}
        </div>
      )}
    </div>
  );
}

function InsightCard({ article, featured }: { article: Article; featured?: boolean }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className={cn(
        "group flex min-h-72 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/35 hover:shadow-[0_20px_50px_rgba(11,31,51,0.08)] sm:p-8",
        featured && "md:col-span-2 lg:flex-row lg:items-center lg:gap-10",
      )}
    >
      <div className={cn(featured && "lg:flex-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-teal/20 bg-teal/[0.07] px-3 py-1.5 text-[0.62rem] font-bold text-teal-dark uppercase">{article.category}</span>
          {article.reviewRequired ? <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[0.62rem] font-bold text-amber-900 uppercase">Editorial review pending</span> : null}
        </div>
        <h2 className={cn("mt-5 font-heading text-2xl font-bold leading-9 tracking-[-0.03em] text-navy", featured && "lg:text-3xl lg:leading-11")}>{article.title}</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">{article.excerpt}</p>
      </div>
      <div className={cn("mt-7 flex items-center justify-between gap-4 border-t border-slate-100 pt-5", featured && "lg:mt-0 lg:w-64 lg:flex-none lg:border-t-0 lg:pt-0")}>
        <span className="text-sm font-bold text-navy">Read article</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-teal/10 text-teal-dark transition-colors group-hover:bg-teal group-hover:text-navy-deep">
          <ArrowRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </Link>
  );
}
