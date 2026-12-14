import type { Metadata } from "next";
import Link from "next/link";
import ArticleLeadMagnet from "@/components/ArticleLeadMagnet";
import SchemaGeneratorClient from "@/app/tools/schema-generator/SchemaGeneratorClient";
import { SITE } from "@/lib/site-schema";

const PAGE_URL = `${SITE}/resources/solution/schema-generator`;
const TITLE = "Free Schema Markup Generator | JSON-LD Tool";
const DESCRIPTION =
  "Create JSON-LD drafts for local businesses, law firms, products, FAQs, articles and reviews. Copy, check and adapt your structured data before publishing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: { "en-US": PAGE_URL, "x-default": PAGE_URL },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SearchPrex",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: "What does a schema markup generator do?",
    a: "It creates a JSON-LD draft from the details you enter. This tool supports LocalBusiness, LegalService, Product, FAQPage, Article and Review markup. Review every field and make sure it describes visible, accurate content on the page before publishing.",
  },
  {
    q: "Does schema markup improve rankings or guarantee rich results?",
    a: "No. Structured data helps search engines interpret page information and can make eligible pages candidates for supported search features. Google does not guarantee a rich result or ranking improvement, even when markup passes a test.",
  },
  {
    q: "How should I test generated JSON-LD?",
    a: "Check the finished markup with the Schema.org Validator for vocabulary and syntax, and use Google's Rich Results Test when the type supports a Google rich result. After publishing, inspect the URL and any relevant Search Console enhancement report.",
  },
  {
    q: "Can I add every schema type to one page?",
    a: "Use only types that describe the page's real content. A page can contain connected entities, but markup must be accurate, visible to users where required, and consistent with the relevant search feature guidelines.",
  },
  {
    q: "Can I use Review or FAQPage markup to get stars or FAQ snippets?",
    a: "The generator can draft those formats, but eligibility is limited by Google's feature-specific policies. Do not create or mark up fictitious reviews, ratings, or hidden FAQ content. Google currently shows FAQ rich results mainly for well-known authoritative government and health websites.",
  },
];

const SCHEMA_TYPES = [
  {
    name: "Local business",
    type: "LocalBusiness",
    detail: "Describe a real business, its contact details and postal address. Keep the name, address and phone consistent with the page and business profile.",
  },
  {
    name: "Law firm",
    type: "LegalService",
    detail: "Draft firm-level details, service area and practice topics. Add only attorney and office information that is accurate and shown on the site.",
  },
  {
    name: "Product",
    type: "Product + Offer",
    detail: "Create a product and offer draft with price, currency and availability. Ratings should represent genuine reviews that meet Google's policies.",
  },
  {
    name: "Article",
    type: "Article",
    detail: "Describe a published article with its headline, author, publisher and dates. Make sure the URLs and dates match the live page.",
  },
  {
    name: "FAQ",
    type: "FAQPage",
    detail: "Represent visible questions and answers. This markup does not guarantee FAQ search enhancements; Google limits those results to a small set of authoritative sites.",
  },
  {
    name: "Review",
    type: "Review",
    detail: "Draft a review of an identified item using a real reviewer and truthful review text. Google restricts self-serving review snippets for some business types.",
  },
];

const RELATED = [
  {
    href: "/resources/technical-seo-checklist",
    title: "Technical SEO checklist",
    description: "Check crawling, indexing and page-level implementation after adding structured data.",
  },
  {
    href: "/resources/google-business-profile-checklist",
    title: "Google Business Profile checklist",
    description: "Review local business information alongside your LocalBusiness markup.",
  },
  {
    href: "/blog/law-firm-schema-markup",
    title: "Law firm schema markup guide",
    description: "Learn how LegalService and attorney entities can be represented accurately.",
  },
  {
    href: "/blog/schema-markup-ecommerce",
    title: "Product schema for ecommerce",
    description: "Review the product, offer and review details needed for ecommerce structured data.",
  },
  {
    href: "/resources/solution/serp-simulator",
    title: "Search snippet preview tool",
    description: "Review your page title and description as a separate part of search presentation.",
  },
  {
    href: "/resources/solution/ai-search",
    title: "AI search visibility audit",
    description: "Explore a separate review of brand mentions and citations across AI search experiences.",
  },
];

export default function SchemaGeneratorSolutionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE}#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
          { "@type": "ListItem", position: 3, name: "Solutions", item: `${SITE}/resources/solution` },
          { "@type": "ListItem", position: 4, name: "Schema Markup Generator", item: PAGE_URL },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#application`,
        name: "SearchPrex Schema Markup Generator",
        url: PAGE_URL,
        description: "A browser-based tool that drafts JSON-LD for six schema types. Review and validate generated markup before publishing.",
        applicationCategory: "SEO tool",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        publisher: { "@id": `${SITE}#organization` },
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
            <span className="font-medium text-neutral-900">Schema generator</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Free JSON-LD tool</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">Schema Markup Generator</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
              Draft JSON-LD for a local business, law firm, product, article, FAQ or review. Copy the code, verify that it matches the visible page, then test it before publishing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Structured data can help search engines interpret a page. It does not guarantee rankings, citations or enhanced search results.
            </p>
            <a href="#generator" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-950">
              Create JSON-LD markup <span className="ml-2" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id="generator" aria-labelledby="generator-heading" className="scroll-mt-20 border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Build a draft</p>
            <h2 id="generator-heading" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Generate structured data for your page</h2>
            <p className="mt-2 leading-relaxed text-slate-600">Choose a type and enter information that is accurate, current and visible to visitors. This tool creates a starting point; it does not validate the result automatically.</p>
          </div>
          <SchemaGeneratorClient />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Choose what fits the page</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Six JSON-LD types this generator can draft</h2>
            <p className="mt-3 leading-relaxed text-slate-700">Use the most specific type that accurately describes the content. Do not add markup just to target a search feature.</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SCHEMA_TYPES.map((item) => (
              <article key={item.type} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-blue-900">{item.type}</p>
                <h3 className="mt-2 text-lg font-bold">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Before it goes live</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">How to use the JSON-LD safely</h2>
            <p className="mt-3 leading-relaxed text-slate-700">A valid JSON file can still contain incorrect or ineligible markup. Use this review sequence before adding it to a production page.</p>
          </div>
          <ol className="mt-7 grid gap-4 md:grid-cols-2">
            {[
              ["Choose the page's main entity", "Select the schema type that fits the page and the actual business, item or article it describes."],
              ["Enter verified details", "Use the live page and business records as the source. Do not add hidden, invented or outdated information."],
              ["Validate the output", "Check syntax and Schema.org properties with the Schema.org Validator. Use Google's Rich Results Test for types that support a Google search feature."],
              ["Publish and monitor", "Add the code to the page it describes, inspect the live URL, and review Search Console reports where available."],
            ].map(([title, body], index) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-950 text-sm font-extrabold text-white">{index + 1}</span>
                <div><h3 className="font-bold">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href="https://validator.schema.org/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4">Open Schema.org Validator ↗</a>
            <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4">Open Google Rich Results Test ↗</a>
            <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4">Read Google structured data policies ↗</a>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Continue your SEO workflow</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">Structured data is one part of a technically sound, useful page. These guides and tools cover related implementation and search visibility questions.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED.map((item) => (
              <article key={item.href} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-bold"><Link href={item.href} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-900">{item.title}</Link></h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16" aria-labelledby="schema-faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Clear answers</p>
          <h2 id="schema-faq-heading" className="mt-2 text-center text-3xl font-extrabold tracking-tight">Schema markup questions</h2>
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

      <ArticleLeadMagnet
        variant="bottom"
        source="schema-generator-solution"
        copy={{
          headline: "Want a second look at your structured data?",
          sub: "Request a SearchPrex review of your markup and related technical SEO issues, with findings prioritized for your site.",
        }}
      />
    </main>
  );
}
