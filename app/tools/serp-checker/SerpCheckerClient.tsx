"use client";
// app/tools/serp-checker/SerpCheckerClient.tsx
// SERP Checker UI. Styling follows ToolsClient.tsx: navy #0a0f2e, purple #534AB7,
// green #3eb489 on the #eeeef5 page background, framer-motion fade-ups, lucide icons.

import ArticleLeadMagnet from "@/components/ArticleLeadMagnet";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search, Loader2, TriangleAlert, ChevronDown, X, Plus, ArrowRight,
  BarChart3, Trophy, Sparkles, Globe, Database, ExternalLink, Target, Lock,
} from "lucide-react";
import {
  MAX_KEYWORDS,
  SERP_COUNTRIES,
  SERP_FEATURE_META,
  domainMatches,
  normalizeDomain,
  positionBand,
  type SerpKeywordResult,
  type SerpResponse,
} from "@/lib/serp-types";

const GREEN = "#171717";
const PURPLE = "#171717";

type Faq = { q: string; a: string };

export default function SerpCheckerClient({ faqs, showExtendedContent = true }: { faqs: Faq[]; showExtendedContent?: boolean }) {
  const [domain, setDomain] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [country, setCountry] = useState(SERP_COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SerpResponse | null>(null);

  const atLimit = keywords.length >= MAX_KEYWORDS;

  function addKeyword() {
    const k = draft.trim().replace(/\s+/g, " ");
    if (!k || atLimit) return;
    if (keywords.some((x) => x.toLowerCase() === k.toLowerCase())) {
      setDraft("");
      return;
    }
    setKeywords((prev) => [...prev, k]);
    setDraft("");
  }

  function removeKeyword(k: string) {
    setKeywords((prev) => prev.filter((x) => x !== k));
  }

  async function runCheck(e?: React.FormEvent) {
    e?.preventDefault();
    if (loading) return;

    // Include a keyword still sitting in the input so the button never "does nothing".
    const pending = draft.trim().replace(/\s+/g, " ");
    const all = pending && !keywords.some((x) => x.toLowerCase() === pending.toLowerCase())
      ? [...keywords, pending].slice(0, MAX_KEYWORDS)
      : keywords;

    if (!normalizeDomain(domain)) {
      setError("Enter a valid domain, e.g. searchprex.com");
      return;
    }
    if (all.length === 0) {
      setError("Add at least one keyword to check.");
      return;
    }

    setKeywords(all);
    setDraft("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/serp-checker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, keywords: all, country: country.code }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Check failed. Please try again.");
      setData(json as SerpResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const isPreview = data?.source === "preview";
  // Only meaningful when we actually looked. In preview mode every result has
  // found === false, which would have incorrectly claimed a confirmed ranking
  // absence even though preview examples do not measure the user's domain.
  const missing = data && !isPreview ? data.results.filter((r) => !r.found).length : 0;

  // Carries the visitor's work across to the audit form instead of making them
  // retype it. See the useEffect in app/free-audit/FreeAuditClient.tsx.
  const auditHref = data
    ? `/free-audit?website=${encodeURIComponent(data.domain)}&keywords=${encodeURIComponent(
        data.results.map((r) => r.keyword).join(", "),
      )}`
    : "/free-audit";

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero + form ── */}
      <section className="pt-28 pb-12 border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 mb-6">
            <Link href="/" className="text-slate-600 text-sm hover:text-neutral-950 transition-colors">Home</Link>
            <span className="text-slate-400">›</span>
            <Link href="/resources/solution" className="text-slate-600 text-sm hover:text-neutral-950 transition-colors">Solutions</Link>
            <span className="text-slate-400">›</span>
            <span className="text-neutral-950 text-sm font-semibold">SERP Checker</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-full px-4 py-2 mb-5">
            <Target className="h-3.5 w-3.5 text-neutral-900" />
            <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest">Free SERP Checker</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-neutral-950 mb-4 leading-tight">
            Free SERP Checker: <span className="text-neutral-950">Analyze Google Results</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl leading-relaxed mb-8">
            Your own searches can vary by location and context. Enter a domain and up to{" "}
            {MAX_KEYWORDS} keywords for a country-level snapshot of returned Google results, available SERP features,
            and whether your domain appears in the returned results. This is a point-in-time check, not historical tracking.
          </p>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed -mt-4 mb-8">
            Want to see how a title and meta description will look in Google instead?{" "}
            <Link href="/resources/solution/serp-simulator" className="font-semibold text-neutral-950 underline underline-offset-2">
              Use the SERP simulator
            </Link>
            .
          </p>

          {/* Form */}
          <form onSubmit={runCheck} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">

            {/* Domain + country */}
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-600 mb-2">
              Your domain
            </label>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="searchprex.com"
                  aria-label="Your domain"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-base font-medium text-neutral-950 placeholder-slate-400 outline-none transition-colors focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/15"
                />
              </div>

              {/* Country picker */}
              <div className="relative sm:w-56">
                <button
                  type="button"
                  onClick={() => setCountryOpen((v) => !v)}
                  className="flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-slate-50"
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="text-lg leading-none">{country.flag}</span>
                    <span className="truncate">{country.name}</span>
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-600 transition-transform ${countryOpen ? "rotate-180" : ""}`} />
                </button>
                {countryOpen && (
                  <div className="absolute z-20 mt-2 max-h-72 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                    {SERP_COUNTRIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => { setCountry(c); setCountryOpen(false); }}
                        className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm text-neutral-950 transition-colors hover:bg-slate-50"
                      >
                        <span className="text-lg leading-none">{c.flag}</span>
                        <span className="flex-1">{c.name}</span>
                        <span className="text-xs text-slate-400">{c.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Keywords */}
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-600 mb-2">
              Keywords <span className="text-slate-400 normal-case tracking-normal font-medium">({keywords.length}/{MAX_KEYWORDS})</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); addKeyword(); }
                  }}
                  disabled={atLimit}
                  placeholder={atLimit ? `Limit of ${MAX_KEYWORDS} keywords reached` : "personal injury lawyer wichita"}
                  aria-label="Keyword to check"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-base font-medium text-neutral-950 placeholder-slate-400 outline-none transition-colors focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/15 disabled:bg-slate-50 disabled:cursor-not-allowed"
                />
              </div>
              <button
                type="button"
                onClick={addKeyword}
                disabled={atLimit || !draft.trim()}
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-neutral-950 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>

            {keywords.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <span key={k} className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-950">
                    {k}
                    <button type="button" onClick={() => removeKeyword(k)} aria-label={`Remove ${k}`} className="transition-opacity hover:opacity-60">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-6 font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
              {loading ? "Checking Google…" : "Check SERP"}
            </button>
          </form>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">No signup. Up to {MAX_KEYWORDS} keywords per run; live provider checks have a daily limit of 15 keyword lookups per visitor (UTC reset).</p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              <TriangleAlert className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
        </div>
      </section>

      {/* ── Results ── */}
      {data && (
        <section className="py-12 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

            <SourceBanner source={data.source} />

            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-2xl font-black text-neutral-950">
                {data.domain}
              </h2>
              <span className="text-sm text-slate-600">
                {data.results.length} keyword{data.results.length === 1 ? "" : "s"} · {data.location}
              </span>
            </div>

            <div className="mt-5 space-y-5">
              {data.results.map((r, i) => (
                <motion.div
                  key={r.keyword}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ResultCard result={r} />
                </motion.div>
              ))}
            </div>

            {isPreview && (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-slate-300 bg-white p-8 text-center">
                <p className="text-xl font-black text-neutral-950">
                  Want the real position for {data.domain}?
                </p>
                <p className="max-w-xl text-sm text-slate-600">
                  Live position data wasn&apos;t available for this request — but the founder can run
                  {data.results.length === 1 ? " your keyword " : ` all ${data.results.length} of your keywords `}
                  by hand and send back the actual numbers, who&apos;s outranking you, and a 90-day
                  plan. Free, within 24 hours.
                </p>
                <Link href={auditHref}
                  className="group mt-2 inline-flex items-center gap-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5">
                  <BarChart3 className="h-4 w-4" /> Get My Real Rankings
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <p className="text-xs text-slate-500">
                  No credit card. Your domain and keywords carry over.
                </p>
              </div>
            )}

            {missing > 0 && (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <p className="text-xl font-black text-neutral-950">
                  {missing} keyword{missing === 1 ? " was" : "s were"} not found in the returned organic results.
                </p>
                <p className="max-w-xl text-sm text-slate-600">
                  A missing ranking is a symptom, not the problem. Get the founder to review the whole
                  picture — free, with a 90-day roadmap, within 24 hours.
                </p>
                <Link href={auditHref}
                  className="group mt-2 inline-flex items-center gap-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5">
                  <BarChart3 className="h-4 w-4" /> Get Free SEO Audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── How to use the checker ── */}
      <section aria-labelledby="serp-howto-heading" className="border-b border-slate-200 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 id="serp-howto-heading" className="text-center text-2xl font-black text-neutral-950 sm:text-3xl">How to use the SERP Checker</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["1", "Enter your domain and keywords", `Add your website and up to ${MAX_KEYWORDS} target queries. Keep each keyword focused on one search intent.`],
              ["2", "Choose the target country", "Select the country you want to inspect. This checker reports country-level results, not a city or device-specific ranking."],
              ["3", "Review results and SERP features", "Check the returned organic listings, your domain when found, and the search features detected for the query."],
            ].map(([number, title, description]) => (
              <li key={number} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg font-black text-emerald-900">{number}</span>
                <div><h3 className="font-bold text-neutral-950">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {showExtendedContent && <>
      {/* ── How to read the results ── */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-black text-neutral-950">How to read your results</h2>
          <div className="space-y-4">
            {[
              {
                n: "1",
                t: "Treat this as a snapshot, not rank history",
                d: "This check captures one provider response for the selected country and does not track changes over time. Search results can vary by location, device and context, so use the same settings when comparing future checks.",
              },
              {
                n: "2",
                t: "The URL that ranks matters more than the number",
                d: "Check whether the returned page matches the query's intent. If the wrong page appears, review page targeting and internal links before trying to move a position number.",
              },
              {
                n: "3",
                t: "Position #1 isn't the top of the page any more",
                d: "AI Overviews, featured snippets, local packs and People Also Ask can change what appears above organic listings. Review the detected features alongside the organic results rather than reading rank position alone.",
              },
              {
                n: "4",
                t: "Who's above you tells you what to build",
                d: "Look at the page types and domains returned. Directories, local businesses or discussion pages can indicate different expectations for content and search intent; validate the pattern across related queries before changing your strategy.",
              },
            ].map((s) => (
              <div key={s.n} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-sm font-black text-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-bold text-neutral-950">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERP feature glossary ── */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-2 text-2xl font-black text-neutral-950">
            What each SERP feature means
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-slate-600">
            A SERP feature is anything Google puts on the results page that isn&apos;t a plain blue
            link. Each one takes clicks away from the organic results — and each one is its own
            opportunity to appear.
          </p>
          <dl className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(SERP_FEATURE_META) as Array<keyof typeof SERP_FEATURE_META>).map((key) => {
              const meta = SERP_FEATURE_META[key];
              return (
                <div key={key} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <dt>
                    <span
                      className="inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold"
                      style={{ background: meta.bg, color: meta.color }}
                    >
                      {meta.label}
                    </span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate-600">{meta.hint}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* ── Why your own searches lie to you ── */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-black text-neutral-950">
            Why your position looks different when you search
          </h2>
          <div className="space-y-3">
            {[
              ["Search history", "Google knows you've visited your own site hundreds of times. It ranks what you engage with higher — for you, and only for you."],
              ["Location", "Results shift between countries, cities and even neighbourhoods. Checking from your office is checking one very specific SERP."],
              ["Device and account", "Desktop and mobile return different results, and being signed in changes them again. An incognito window helps but does not fully strip personalisation."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-neutral-950">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">
            This checker uses a country selection and does not set a city, device or personal Google account context. Use it as a consistent comparison point, then compare it with your own Search Console performance data.
          </p>
        </div>
      </section>

      {/* ── FAQ (matches FAQPage schema) ── */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-2xl font-black text-neutral-950">Quick Answers</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-neutral-950">
                  {f.q}
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-600 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tear-down form — the offer, in place, instead of only a link ── */}
      <ArticleLeadMagnet
        variant="bottom"
        source="serp-checker"
        copy={{
          headline: "Want to climb into the Top 3 for these keywords? Send me your URL.",
          sub: "I'll analyze why competitors are outranking you and send back a prioritized 90-day SEO action plan — within 24 hours.",
        }}
      />

      {/* ── NicheSEO Pro banner ── */}
      <section className="py-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-neutral-900 px-8 py-10 text-center lg:flex-row lg:text-left">
            <div>
              <h2 className="text-2xl font-black text-white mb-2">Need more than a snapshot of one results page?</h2>
              <p className="max-w-xl text-neutral-300">
                NicheSEO Pro audits your whole site, finds the pages Google is skipping, and rewrites
                thin product copy at scale. The free plan includes 3 site audits a month.
              </p>
            </div>
            <a href="https://nicheseopro.com/"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-neutral-950 transition-colors hover:bg-slate-100">
              <Sparkles className="h-4 w-4" /> Try NicheSEO Pro free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
      </>}

      {/* ── Floating CTA ── */}
      <Link href="/free-audit"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-3 text-sm font-bold text-white shadow-2xl transition-all hover:scale-105 sm:bottom-5 sm:right-5 sm:px-5 sm:py-3.5">
        <BarChart3 className="h-4 w-4" /> Reality Check
      </Link>
    </div>
  );
}

/* ------------------------------- Sub-components ---------------------------- */

function SourceBanner({ source }: { source: "dataforseo" | "serper" | "preview" }) {
  if (source !== "preview") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
        <Database className="h-4 w-4 shrink-0" />
        Live results supplied by {source === "serper" ? "Serper" : "DataForSEO"} for this check — a point-in-time snapshot with detected SERP features.
      </div>
    );
  }
  return null;
}

function ResultCard({ result: r }: { result: SerpKeywordResult }) {
  const isPreview = r.source === "preview";
  const band = positionBand(r.position);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="h-1 w-full" style={{ background: r.found ? PURPLE : "#e2e8f0" }} />

      <div className="p-6">
        {/* Header: keyword + position */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Keyword</p>
            <h3 className="mt-1 text-lg font-black text-neutral-950 break-words">{r.keyword}</h3>
          </div>
          <div className="flex items-center gap-3">
            {isPreview ? (
              <div className="text-right">
                <Lock className="ml-auto h-6 w-6 text-slate-400" aria-hidden />
                <span className="mt-1.5 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                  Not measured
                </span>
              </div>
            ) : (
              <div className="text-right">
                <p className="text-3xl font-black leading-none" style={{ color: band.color }}>
                  {r.position !== null ? `#${r.position}` : "—"}
                </p>
                <span className="mt-1.5 inline-block rounded-full px-2.5 py-1 text-[10px] font-bold"
                  style={{ background: band.bg, color: band.color }}>
                  {band.label}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* AI Overview callout */}
        {r.isAiOverview && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-semibold text-neutral-950">
            <Sparkles className="h-4 w-4 shrink-0" />
            You&apos;re cited in Google&apos;s AI Overview for this query.
          </div>
        )}

        {/* Your ranking URL */}
        {r.yourResult && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700">
              <Trophy className="h-3.5 w-3.5" /> Your ranking page
            </div>
            <p className="mt-1.5 font-bold text-neutral-950 break-words">{r.yourResult.title}</p>
            <a href={r.yourResult.url} target="_blank" rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-800 break-all hover:underline">
              {r.yourResult.url} <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
        )}

        {!r.found && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            {isPreview ? (
              <>
                We haven&apos;t checked where{" "}
                <strong className="text-neutral-950">{r.yourDomain}</strong> ranks for this keyword —
                that needs live search data, which wasn&apos;t available for this request.
              </>
            ) : (
              <>
                <strong className="text-neutral-950">{r.yourDomain}</strong> was not found in the
                {" "}{r.totalResults} organic results returned for this keyword in {r.location}.
              </>
            )}
          </div>
        )}

        {/* SERP features */}
        {r.features.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              {isPreview ? "SERP features to watch on this query type" : "SERP features"}
            </p>
            <div className="flex flex-wrap gap-2">
              {r.features.map((f) => {
                const meta = SERP_FEATURE_META[f];
                return (
                  <span key={f} title={meta.hint}
                    className="cursor-help rounded-lg px-2.5 py-1 text-[11px] font-bold"
                    style={{ background: meta.bg, color: meta.color }}>
                    {meta.label}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Top 10 */}
        {r.top10.length > 0 && (
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-slate-500">
              {isPreview ? `Example top ${r.top10.length} — layout only` : `Top ${r.top10.length} results`}
            </p>
            <ol className="space-y-1.5">
              {r.top10.map((item) => {
                const isYou = domainMatches(item.domain, r.yourDomain);
                return (
                  <li key={item.rank}
                    className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 ${
                      isYou ? "border-emerald-200 bg-emerald-50" : "border-transparent bg-slate-50"
                    }`}>
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black ${
                      isYou ? "bg-emerald-600 text-white" : "bg-white text-slate-600 border border-slate-200"
                    }`}>
                      {item.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-neutral-950">{item.title || item.domain}</p>
                      <p className={`truncate text-xs ${isYou ? "text-emerald-700 font-semibold" : "text-slate-600"}`}>
                        {item.domain}{isYou && " — that's you"}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Competitors */}
        {r.competitors.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              {isPreview ? "Example competitor set" : "Domains owning this SERP"}
            </p>
            <div className="flex flex-wrap gap-2">
              {r.competitors.map((c) => (
                <span key={c.domain}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                    domainMatches(c.domain, r.yourDomain)
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}>
                  {c.domain}
                  {c.count > 1 && <span className="text-slate-400">×{c.count}</span>}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
