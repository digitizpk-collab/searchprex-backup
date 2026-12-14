import type { Metadata } from "next";
import Link from "next/link";
import ArticleLeadMagnet from "@/components/ArticleLeadMagnet";
import { Breadcrumb, FaqList, PageHero, Section, SectionHeading, Accent } from "@/components/layout";
import { SITE, founderRef, organizationRef, websiteRef } from "@/lib/site-schema";
import SerpSimulatorClient from "@/app/tools/serp-simulator/SerpSimulatorClient";

const PAGE_URL = `${SITE}/resources/solution/serp-simulator`;
const TITLE = "Free SERP Simulator: Title & Meta Preview | SearchPrex";
const DESCRIPTION =
  "Preview page titles, meta descriptions and URLs on desktop and mobile. Check pixel width and likely truncation with this free SERP simulator.";
const LAST_REVIEWED = "2026-12-14";

const link = "underline underline-offset-2 hover:text-neutral-950 font-medium";

const DOCS = {
  titles: "https://developers.google.com/search/docs/appearance/title-link",
  snippets: "https://developers.google.com/search/docs/appearance/snippet",
  reviews: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet",
  faq: "https://developers.google.com/search/blog/2023/08/howto-faq-changes",
};

const FAQS = [
  {
    q: "What is a SERP simulator?",
    a: "A SERP simulator gives you an estimate of how a page title, meta description and URL may appear in search results. This tool previews desktop and mobile layouts, estimates text width in pixels, marks likely truncation and highlights a query term. It is a visual guide, not a live Google result.",
  },
  {
    q: "How long can a title tag be in Google?",
    a: "Google has no fixed character limit for title links. Display width varies by device and query, and Google may rewrite a title. Use the simulator's pixel estimate as a guide, write a concise title that describes the page, and put its main topic early.",
  },
  {
    q: "How long should a meta description be?",
    a: "There is no fixed character limit for a meta description in Google Search. Snippets are shortened as needed for the device and query, and Google may use relevant page text instead of your description. Keep it specific, useful and aligned with the page.",
  },
  {
    q: "Why does Google show a different title from mine?",
    a: "Google can build a title link from the page title, prominent headings, other page text and links pointing to the page. It may choose different text when those sources are unclear, outdated, repetitive or do not describe the page well.",
  },
  {
    q: "Can I get review stars or FAQ dropdowns in my result?",
    a: "This simulator can show a visual example, but it cannot determine whether a page qualifies for a rich result. Google limits review snippets to eligible structured data and does not show self-serving review snippets for LocalBusiness or Organization pages. FAQ rich results are generally limited to well-known, authoritative government and health sites, so most sites should not expect an FAQ dropdown.",
  },
  {
    q: "Is anything I type stored or sent anywhere?",
    a: "No. The simulator runs entirely in your browser. Nothing you type is sent to SearchPrex or anyone else. The share link puts your title and description in the link itself, so only share it where you are happy for them to be seen.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SearchPrex",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function SerpSimulatorSolutionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "SearchPrex SERP Simulator",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any (runs in the browser)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        creator: organizationRef,
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        isPartOf: websiteRef,
        author: founderRef,
        mainEntity: { "@id": `${PAGE_URL}#app` },
        dateModified: LAST_REVIEWED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
          { "@type": "ListItem", position: 3, name: "Solutions", item: `${SITE}/resources/solution` },
          { "@type": "ListItem", position: 4, name: "SERP Simulator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="pt-24 sm:pt-28">
        <PageHero
          pillText="Free SEO Snippet Tool"
          title={
            <>
              Free SERP simulator &amp; <Accent color="teal">Google snippet preview</Accent>
            </>
          }
          subtitle="Preview a page title, meta description and URL on desktop or mobile. Check likely truncation and pixel width before you publish."
          date="Updated December 2026 • Free browser-based preview"
        />

        <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
          <Breadcrumb
            items={[
              { label: "Resources", href: "/resources" },
              { label: "Solutions", href: "/resources/solution" },
              { label: "SERP Simulator" },
            ]}
          />
        </div>

        <section id="simulator" className="py-8 bg-slate-50 border-y border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SerpSimulatorClient />
          </div>
        </section>

        <Section width="reading">
          <SectionHeading eyebrow="How the preview works" title="Estimate snippet width instead of relying on character counts" />
          <div className="space-y-4 text-base leading-relaxed text-[#374151]">
            <p>
              A character count is only a guess. Letters take different amounts of space: a title full of W and M runs out of
              room far sooner than one full of i and l, so two 55-character titles can end in very different places. That is
              why this simulator estimates rendered width in pixels and marks a possible cut. Its preview uses a common web
              font and simplified result layout; it does not reproduce Google&apos;s live page or guarantee where Google will
              truncate a result.
            </p>
            <p>
              Google publishes no fixed pixel or character limits for title links or snippets. The tool&apos;s width thresholds
              are practical estimates that can vary from what a searcher sees. Keep the main topic and useful detail near the
              beginning, then review the actual page on mobile and desktop.
            </p>
          </div>
        </Section>

        <Section tone="surface" width="reading">
          <SectionHeading eyebrow="Use the tool" title="Preview a search snippet in three steps" />
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              ["Add the page details", "Enter the title tag, meta description, page URL and the query phrase you want to preview."],
              ["Compare desktop and mobile", "Switch device views and check the title, description, URL path and highlighted query words."],
              ["Edit, then copy", "Put the page's clearest value early. Copy the title and description tags when the draft reads well."],
            ].map(([heading, body], index) => (
              <li key={heading} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Step {index + 1}</p>
                <h3 className="mt-2 font-bold text-neutral-950">{heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section width="reading">
          <SectionHeading eyebrow="What the preview includes" title="A practical title tag and meta description check" />
          <div className="space-y-4 text-base leading-relaxed text-[#374151]">
            <p>
              Use the SERP snippet preview to compare title and description width, switch between desktop and mobile layouts,
              review how the page URL is displayed, and see a query phrase highlighted in the description. You can copy the
              drafted HTML tags or share a link that carries the current inputs in its URL.
            </p>
            <p>
              This is an editing aid rather than a live SERP checker: it does not fetch Google results, measure rankings, or
              verify whether a page earns a rich result. Google builds title links and snippets automatically and may show
              different text for different searches. Read{" "}
              <a href={DOCS.titles} className={link} rel="noopener" target="_blank">Google&apos;s guidance on title links</a>
              {" "}and its{" "}
              <a href={DOCS.snippets} className={link} rel="noopener" target="_blank">snippet guidance</a>
              {" "}before treating a preview as a prediction.
            </p>
          </div>
        </Section>

        <Section tone="surface" width="reading">
          <SectionHeading eyebrow="What Google actually shows" title="When Google rewrites your title or snippet" />
          <div className="space-y-4 text-base leading-relaxed text-[#374151]">
            <p>
              Your title tag is Google&apos;s main source for the blue link, but not its only one. According to{" "}
              <a href={DOCS.titles} className={link} rel="noopener" target="_blank">
                Google&apos;s documentation on title links
              </a>
              , it can also use the page&apos;s main heading, other prominent text, anchor text and links pointing to the page.
            </p>
            <p>
              Descriptions work the same way. Google&apos;s{" "}
              <a href={DOCS.snippets} className={link} rel="noopener" target="_blank">
                snippet documentation
              </a>{" "}
              says it uses the meta description when that describes the page better than text taken from the page itself.
            </p>
            <p>
              The stars option in this simulator is only a visual mockup. Google&apos;s{" "}
              <a href={DOCS.reviews} className={link} rel="noopener" target="_blank">review snippet guidelines</a>
              {" "}restrict eligibility, and a business generally cannot use its own site to mark up reviews about itself for star
              results. Google also says FAQ rich results are limited to well-known, authoritative government and health sites;
              see its{" "}
              <a href={DOCS.faq} className={link} rel="noopener" target="_blank">FAQ rich result guidance</a>.
            </p>
          </div>
        </Section>

        <Section tone="surface" width="reading">
          <SectionHeading eyebrow="Related SEO tools" title="Take the next step after your snippet draft" />
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-neutral-950">
                <Link href="/resources/solution/serp-checker" className={link}>Check live search results by keyword and country</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Compare the returned ranking pages and search features for a query. This is a separate tool from the snippet preview.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-neutral-950">
                <Link href="/tools/keyword-research" className={link}>Choose a target query with keyword research</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Map a search phrase to the right page and intent before writing its title and description.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-neutral-950">
                <Link href="/resources/solution/schema-generator" className={link}>Draft structured data with the schema generator</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Review structured data separately; valid markup does not guarantee a rich result in Google.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-neutral-950">
                <Link href="/resources/technical-seo-checklist" className={link}>Review technical SEO before publishing</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Check whether the page can be crawled, indexed and understood after updating its search snippet.</p>
            </article>
          </div>
        </Section>

        <Section width="reading">
          <SectionHeading eyebrow="FAQ" title="SERP simulator questions, answered" />
          <FaqList faqs={FAQS} name="serp-simulator-solution-faq" />
        </Section>

        <ArticleLeadMagnet
          variant="bottom"
          source="solution:serp-simulator"
          copy={{
            headline: "Snippets fixed, still no clicks? Send me your URL.",
            sub: "I’ll look at what you rank for, what the results above you do better, and what to change first — written by me, within 24 hours.",
          }}
        />
      </div>
    </main>
  );
}
