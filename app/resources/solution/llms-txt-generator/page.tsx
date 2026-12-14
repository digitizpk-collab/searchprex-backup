import type { Metadata } from "next";
import Link from "next/link";
import LlmsTxtClient from "@/app/tools/llms-txt-generator/LlmsTxtClient";
import { SITE } from "@/lib/site-schema";

const PAGE_URL = `${SITE}/resources/solution/llms-txt-generator`;
const TITLE = "Free llms.txt Generator & AI robots.txt Rules";
const DESCRIPTION =
  "Draft an llms.txt file and optional AI crawler rules for robots.txt. See what each file can do, what it cannot do, and review each rule before publishing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: { "en-US": PAGE_URL, "x-default": PAGE_URL },
  },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "SearchPrex", type: "website", locale: "en_US" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: "What is an llms.txt file?",
    a: "llms.txt is an optional, emerging convention for publishing a concise Markdown overview and links from a website's root, such as example.com/llms.txt. Whether an AI service uses it depends on that service; publishing one does not guarantee crawling, indexing, citations or visibility.",
  },
  {
    q: "Does llms.txt help Google rankings or AI Overviews?",
    a: "Google says its Search systems do not use llms.txt and that publishing one neither helps nor harms Google Search visibility. Keep the focus on crawlable, useful pages, internal links, accurate business information and Search Console measurement.",
  },
  {
    q: "Does robots.txt tell AI systems to cite my site?",
    a: "No. robots.txt gives crawler-specific access instructions that compliant bots may follow. Allowing a search crawler can let it access public pages, but it does not require an AI service to retrieve or cite them. Other site controls, such as a firewall, can also affect access.",
  },
  {
    q: "Does Google-Extended control Google Search or AI Overviews?",
    a: "No. Google documents Google-Extended as a control for certain non-Search generative AI training and grounding uses. It does not affect inclusion in Google Search or act as a ranking signal. Google Search AI features use separate controls in Search Console and require Googlebot access.",
  },
  {
    q: "Does llms.txt replace robots.txt or an XML sitemap?",
    a: "No. robots.txt communicates crawler access rules, while an XML sitemap lists URLs you want search engines to discover. llms.txt is an optional Markdown file and should not replace either one.",
  },
  {
    q: "Are the example templates real business information?",
    a: "No. The industry presets contain sample text for demonstrating the format. Replace every name, URL, claim, statistic and contact detail with information verified for your own website before downloading or publishing.",
  },
];

const RELATED = [
  {
    href: "/resources/technical-seo-checklist",
    title: "Technical SEO checklist",
    description: "Prioritize crawlability, indexing, redirects and page experience before adding optional files.",
  },
  {
    href: "/resources/solution/schema-generator",
    title: "Schema markup generator",
    description: "Draft JSON-LD for visible business, legal, product and article information, then validate it.",
  },
  {
    href: "/resources/solution/ai-search",
    title: "AI search visibility audit",
    description: "Review brand mentions and citations as a measurement task; no file or crawler rule guarantees them.",
  },
  {
    href: "/resources/solution/serp-checker",
    title: "Google SERP checker",
    description: "Inspect a point-in-time search result snapshot for a query and country.",
  },
];

const OFFICIAL_SOURCES = [
  { href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", label: "Google: AI search guidance and llms.txt" },
  { href: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls", label: "Google: generative AI content controls" },
  { href: "https://developers.openai.com/api/docs/bots", label: "OpenAI: crawler documentation" },
  { href: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers", label: "Perplexity: crawler documentation" },
  { href: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler", label: "Anthropic: crawler documentation" },
  { href: "https://support.apple.com/119829", label: "Apple: Applebot and Applebot-Extended" },
];

export default function LlmsTxtGeneratorSolutionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: { "@id": `${PAGE_URL}#tool` },
      },
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#tool`,
        name: "SearchPrex llms.txt and AI robots.txt Generator",
        url: PAGE_URL,
        description: "A browser-based tool for drafting an optional llms.txt Markdown file and explicit robots.txt disallow rules for selected AI-related user agents.",
        applicationCategory: "SEO tool",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
          { "@type": "ListItem", position: 3, name: "Solutions", item: `${SITE}/resources/solution` },
          { "@type": "ListItem", position: 4, name: "llms.txt Generator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-200 bg-slate-50 px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
            <Link href="/resources" className="hover:text-blue-900 hover:underline">Resources</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <Link href="/resources/solution" className="hover:text-blue-900 hover:underline">SEO tools</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <span className="font-medium text-neutral-900">llms.txt generator</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Free Markdown and robots.txt tool</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">llms.txt &amp; AI Crawler Rules Generator</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
              Draft an optional <code className="rounded bg-white px-1.5 py-0.5 text-base">/llms.txt</code> overview and review crawler-specific rules for your <code className="rounded bg-white px-1.5 py-0.5 text-base">robots.txt</code> file.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              These files do not guarantee AI citations or improve Google rankings. Google says its Search systems ignore llms.txt; use robots.txt only after checking what each vendor's user-agent controls.
            </p>
            <a href="#generator" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-950">
              Open the generator <span className="ml-2" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id="generator" aria-labelledby="generator-heading" className="scroll-mt-20 border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Build and review</p>
            <h2 id="generator-heading" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Create a Markdown overview or crawler opt-out snippet</h2>
            <p className="mt-2 leading-relaxed text-slate-600">The selected business preset is sample content. Replace it with verified information. The robots.txt tab outputs only the specific disallow rules you select; it does not add broad allow rules or replace your existing file.</p>
          </div>
          <LlmsTxtClient />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Know what you are publishing</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">What llms.txt and robots.txt can—and cannot—do</h2>
            <p className="mt-3 leading-relaxed text-slate-700">Treat these as optional documentation and access controls. They are not ranking tactics and they cannot instruct an AI answer to cite a particular website.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ["llms.txt", "An optional Markdown file with a short site overview and selected links. Support varies by service; Google Search says it does not use this file."],
              ["robots.txt", "Crawler-specific rules that compliant bots can use when deciding which URLs to fetch. A block can limit access for that bot; it cannot force inclusion or citations."],
              ["XML sitemap", "A URL discovery hint for search engines. Keep your sitemap and robots.txt sitemap declaration managed separately; this generator does not replace either."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Check the purpose first</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">AI crawler names do not all mean the same thing</h2>
            <p className="mt-4 leading-relaxed text-slate-700">Vendors publish separate identifiers for search retrieval, user-requested page fetches, training, and product-use preferences. Review the current vendor documentation before changing access.</p>
            <p className="mt-3 leading-relaxed text-slate-700">For Google Search and AI Overviews, keep Googlebot access and use the Search Console controls if you want to manage Search generative AI features. Google-Extended is a separate, non-Search use control.</p>
            <div className="mt-5 space-y-2 text-sm">
              {OFFICIAL_SOURCES.map((source) => (
                <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="block font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4 hover:text-blue-700">{source.label} ↗</a>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {[
              ["Search crawlers", "Examples: OAI-SearchBot, PerplexityBot and Claude-SearchBot. These are distinct from each provider's training or user-requested fetch agents."],
              ["Training or content-use controls", "Examples: GPTBot, ClaudeBot, Google-Extended and Applebot-Extended. Their purposes differ; Google-Extended and Applebot-Extended are not independent page crawlers."],
              ["Before adding a block", "A robots.txt disallow rule is a preference for compliant crawlers, not access security. Keep existing rules, check host/CDN firewalls, and test the published file."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Continue with the SEO fundamentals</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">For Google visibility, prioritize crawlable pages, useful content and accurate information. These related SearchPrex resources support the next checks.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED.map((item) => (
              <article key={item.href} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-bold"><Link href={item.href} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-900">{item.title}</Link></h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16" aria-labelledby="llms-faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Straight answers</p>
          <h2 id="llms-faq-heading" className="mt-2 text-center text-3xl font-extrabold tracking-tight">llms.txt and AI crawler FAQs</h2>
          <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="cursor-pointer font-bold text-neutral-950 marker:text-emerald-700">{faq.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
