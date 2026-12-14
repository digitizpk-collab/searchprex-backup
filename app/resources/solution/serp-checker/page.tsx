import type { Metadata } from "next";
import Link from "next/link";
import ArticleLeadMagnet from "@/components/ArticleLeadMagnet";
import SerpCheckerClient from "@/app/tools/serp-checker/SerpCheckerClient";
import { SERP_FAQS } from "@/app/tools/serp-checker/page";

const SITE = "https://www.searchprex.com";
const PAGE_URL = `${SITE}/resources/solution/serp-checker`;
const TITLE = "Free Google SERP Checker Tool";
const DESCRIPTION = "Check Google results for up to five keywords by country. Review organic listings, your domain when found, and detected SERP features. Free, no signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: { "en-US": PAGE_URL, "x-default": PAGE_URL },
  },
  openGraph: {
    title: `${TITLE} | SearchPrex`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SearchPrex",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const STRATEGY = [
  ["Start with the query's intent", "Decide whether searchers want a local provider, a comparison, a product, or a practical answer before you change a page."],
  ["Compare the pages that appear", "Review the returned titles, URLs and page types. Look for patterns across several related queries, not one isolated result."],
  ["Check the features around organic listings", "A local pack, featured snippet, People Also Ask or AI Overview may change what is visible above the standard links."],
  ["Choose one page and one action", "Map the query to the most useful existing page. Improve its relevance, internal links or technical accessibility based on the evidence."],
  ["Measure changes in Search Console", "The checker is a one-time snapshot. Use Search Console to review your site's clicks, impressions, queries and page trends over time."],
];

const INCLUDED = [
  ["Keyword and country", "Run up to five search terms in one request and choose from the supported countries."],
  ["Returned organic listings", "Review the top 10 titles and URLs returned for each keyword; the checker also looks for your domain in the organic results returned by its provider."],
  ["Domain visibility", "When your domain is present in the returned results, see its position and ranking URL. If it is not found, the report says so without inventing a rank."],
  ["Detected SERP features", "See features the provider returned, such as a local pack, featured snippet, People Also Ask or video. AI Overview citations are not confirmed by this checker."],
  ["Preview when live data is unavailable", "Preview examples explain the report layout. They are marked as not measured and are not evidence of your real Google position."],
];

const RELATED = [
  { href: "/resources/solution/keyword-research", title: "Expand a keyword cluster", description: "Use the law firm keyword research tool to find related practice-area and location query ideas." },
  { href: "/resources/solution/serp-simulator", title: "Review a title and meta description", description: "Preview how your search snippet may appear on desktop and mobile." },
  { href: "/resources/gsc-regex-library", title: "Group query and page data in Search Console", description: "Use the GSC regex library to filter query and landing-page patterns for analysis." },
  { href: "/resources/technical-seo-checklist", title: "Investigate crawling and indexing", description: "Work through technical checks when a relevant page is missing or not being surfaced." },
  { href: "/resources/google-business-profile-checklist", title: "Audit local visibility signals", description: "Review Google Business Profile basics when local results or the Map Pack appear." },
  { href: "/resources/solution/ai-search", title: "Review AI search visibility", description: "Explore SearchPrex's separate AI search visibility audit for citations and mentions." },
];

export default function SerpCheckerSolutionPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
      { "@type": "ListItem", position: 3, name: "Solutions", item: `${SITE}/resources/solution` },
      { "@type": "ListItem", position: 4, name: "SERP Checker", item: PAGE_URL },
    ],
  };
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SearchPrex SERP Checker",
    url: PAGE_URL,
    description: "A free, no-signup tool for checking returned Google organic results and detected SERP features by keyword and country. It is a point-in-time snapshot, not rank tracking.",
    applicationCategory: "SEO tool",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "SearchPrex", url: SITE },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SERP_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      {[breadcrumbSchema, appSchema, faqSchema].map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <SerpCheckerClient faqs={SERP_FAQS} showExtendedContent={false} />

      <main>
        <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Understand the search results page</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">What is a SERP Checker?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">A SERP checker shows the search results returned for a query and selected location. It helps you inspect the pages competing for attention, check whether your domain appears, and see which search features the provider detected.</p>
              <p className="mt-3 leading-relaxed text-slate-700">SearchPrex&apos;s free SERP Checker checks up to five keywords by country. It gives you a point-in-time view—not historical rank tracking, keyword volume, backlinks or traffic estimates.</p>
              <Link href="/resources/solution/keyword-research" className="mt-5 inline-flex font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4">Find related search terms with the keyword research tool →</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Organic results", "See returned result titles and URLs for a query."],
                ["Your domain", "Check whether your site appears in the results returned."],
                ["SERP features", "Review detected features that can change the results-page layout."],
                ["Country context", "Compare searches using one of the tool's supported countries."],
              ].map(([title, body]) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><h3 className="font-bold text-neutral-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-12 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Read beyond the position</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">Why use a Google SERP Checker?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">A position alone cannot tell you whether the page matches search intent or what else occupies the results page. Inspect the competitors and features, then decide what to investigate next.</p>
              <p className="mt-3 leading-relaxed text-slate-700">For local queries, a Map Pack can appear alongside organic listings. If one appears, compare it with your own profile and local landing pages; the SERP Checker does not measure Maps rankings by city.</p>
              <Link href="/resources/google-business-profile-checklist" className="mt-5 inline-flex font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4">Review the Google Business Profile checklist for local search →</Link>
            </div>
            <div className="space-y-3">
              {[
                ["Compare page types", "Note whether the result set favors local providers, service pages, directories, product pages or informational guides."],
                ["Notice SERP features", "Check for features such as People Also Ask, featured snippets, local packs or AI Overviews when returned."],
                ["Confirm the right landing page", "When your domain appears, review the ranking URL and judge whether it answers the searcher's query."],
              ].map(([title, body]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-neutral-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#0b1f45] px-4 py-12 text-white sm:px-6 sm:py-14">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-300">Turn observations into an action plan</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Need help improving organic visibility?</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-200">Use the snapshot to identify a question, then review the site and search data before deciding what to change. SearchPrex&apos;s free audit can help prioritize the next technical and on-page actions.</p>
            <Link href="/free-audit" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-300 px-6 py-3 text-sm font-extrabold text-blue-950 transition hover:bg-emerald-200">Request a free SEO audit <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">A repeatable review process</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">How to use SERP analysis strategically</h2><p className="mt-3 leading-relaxed text-slate-700">Treat the SERP as evidence about one query and country. Combine it with your own performance and site data before making changes.</p></div>
            <ol className="mt-7 grid gap-4 md:grid-cols-2">
              {STRATEGY.map(([title, body], index) => <li key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-950 text-sm font-extrabold text-white">{index + 1}</span><div><h3 className="font-bold text-neutral-950">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p></div></li>)}
            </ol>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <Link href="/resources/gsc-regex-library" className="font-semibold text-blue-900 underline underline-offset-4">Analyze Search Console queries and pages</Link>
              <Link href="/resources/solution/serp-simulator" className="font-semibold text-blue-900 underline underline-offset-4">Preview a title and meta description</Link>
              <Link href="/resources/technical-seo-checklist" className="font-semibold text-blue-900 underline underline-offset-4">Check technical SEO foundations</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">What the free check returns</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">What&apos;s included in a SERP check?</h2><p className="mt-3 leading-relaxed text-slate-700">The report is designed to show the returned search snapshot clearly. It does not provide all-in-one SEO metrics such as search volume, Authority Score, backlinks or estimated traffic.</p></div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {INCLUDED.map(([title, body]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-neutral-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:px-8">
            <div><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Transparent about the data</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950">How SearchPrex reports SERP data</h2><p className="mt-4 leading-relaxed text-slate-700">When the live search provider returns results, the checker displays the organic listings and features available in that response. A provider result is a point-in-time snapshot, not a promise that every person sees the same Google page.</p><p className="mt-3 leading-relaxed text-slate-700">The location selector is country-level; it does not let you choose a city, device or Google account context. If live data is unavailable, the checker marks the output as a preview and labels the examples “Not measured.” Preview rankings are illustrative, not your actual position.</p></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6"><h3 className="text-lg font-bold text-neutral-950">Use the right source for the next question</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700"><li><strong>Search Console:</strong> your site's historical clicks, impressions, average position and queries.</li><li><strong>This checker:</strong> a one-time view of returned organic results and detected SERP features by keyword and country.</li><li><strong>Rank tracking:</strong> repeated checks with a defined location and schedule; this tool does not store rank history.</li></ul><p className="mt-4 text-sm leading-relaxed text-slate-700">For a deeper AI citation review, see the <Link href="/resources/solution/ai-search" className="font-semibold text-blue-900 underline underline-offset-2">SearchPrex AI Search Visibility Audit</Link>.</p></div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950">Build on your SERP analysis</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">Use the result snapshot to choose a next step. These related SearchPrex tools and guides answer different parts of the SEO workflow.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED.map((item) => <article key={item.href} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-neutral-950"><Link href={item.href} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-900">{item.title}</Link></h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p></article>)}
            </div>
          </div>
        </section>

        <ArticleLeadMagnet
          variant="bottom"
          source="serp-checker"
          copy={{
            headline: "Need help turning a SERP snapshot into an SEO plan?",
            sub: "Share your website and SearchPrex will review relevant search opportunities and send a prioritized set of technical and on-page actions.",
          }}
        />

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-neutral-950">SERP Checker FAQs</h2>
            <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
              {SERP_FAQS.map((faq) => <details key={faq.q} className="group py-5"><summary className="cursor-pointer font-bold text-neutral-950 marker:text-emerald-700">{faq.q}</summary><p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p></details>)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
