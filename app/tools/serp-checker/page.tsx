// app/tools/serp-checker/page.tsx
// Server Component — owns the SEO layer: metadata + www canonical + OG,
// BreadcrumbList, SoftwareApplication and FAQPage schema. UI lives in
// SerpCheckerClient. FAQs are declared here (server file) on purpose: exporting
// arrays from a "use client" file and importing them server-side breaks the build.

import type { Metadata } from "next";
import SerpCheckerClient from "./SerpCheckerClient";

import { getPageSEO } from "@/lib/admin-seo";
const SITE = "https://www.searchprex.com";

// These are rendered on the page AND emitted as FAQPage schema, so they have to
// describe the tool as it actually behaves right now. The previous set opened
// with "It pulls the live Google results page for your keyword" — untrue while
// the tool runs in preview mode, and untrue in structured data is a worse
// problem than untrue in body copy.
export const SERP_FAQS = [
  {
    q: "How does the SearchPrex SERP Checker work?",
    a: "Enter a domain, up to five keywords, and a country. When a live search provider returns data, the checker looks for the domain in the returned organic results and shows available SERP features and competing pages. If live data is unavailable, the result is labeled as a preview and is not a measured ranking.",
  },
  {
    q: "Does the SERP checker provide ongoing rank tracking?",
    a: "No. It runs a point-in-time check for the selected country; it does not keep a ranking history or monitor positions over time. Use Search Console for your site's query performance history.",
  },
  {
    q: "What does “Not measured” mean?",
    a: "It means the live search data provider was not available for that request, so the checker has not confirmed your domain's ranking. Preview examples explain the report layout only and must not be treated as actual Google positions.",
  },
  {
    q: "Why does my position differ from what I see in Google?",
    a: "Search results can vary by location, device, time, and search context. This checker selects a country, not a city or device, and reports a point-in-time result snapshot; it may differ from a manual search or Search Console's aggregated performance data.",
  },
  {
    q: "What is a SERP feature?",
    a: "Anything on a Google results page that isn't a plain blue link — AI Overviews, featured snippets, People Also Ask boxes, local packs, image rows, top stories, shopping listings and knowledge panels. They push organic results down the page, so ranking #1 beneath three of them can earn fewer clicks than ranking #4 on a clean SERP.",
  },
  {
    q: "Does the SERP Checker confirm AI Overview citations?",
    a: "No. The checker reports organic results and the SERP features it can identify from its provider response, but it is not a complete AI Overview citation monitor. For that question, use the separate SearchPrex AI Search Visibility Audit and verify important citations directly.",
  },
  {
    q: "Is it really free, and is there a limit?",
    a: "The public checker is free to use without signing up and accepts up to five keywords per run. Live provider checks are limited to 15 keyword lookups per visitor per UTC day. It is a one-time check, not a stored rank-tracking campaign.",
  },
];

const baseMetadata: Metadata = {
  // No "| SearchPrex" suffix here — app/layout.tsx applies
  // title.template = "%s | SearchPrex" and would double it.
  title: "Free SERP Checker: See Who Ranks and Why",
  // Describes what a visitor actually gets today. Promising "your exact position
  // in the top 100" while the tool runs in preview mode buys a click and loses
  // the trust it was bought with.
  description:
    "See which SERP features own a Google query and what the top 10 looks like. Free, no signup, plus a founder-run check of your real ranking in 24 hours.",
  alternates: { 
    canonical: `${SITE}/tools/serp-checker`,
    languages: {
      "en-US": `${SITE}/tools/serp-checker`,
      "x-default": `${SITE}/tools/serp-checker`,
    }
  },
  openGraph: {
    title: "Free SERP Checker: See Who Ranks and Why | SearchPrex",
    description:
      "See which SERP features own any Google query, what the top 10 looks like, and get your real ranking checked free within 24 hours.",
    url: `${SITE}/tools/serp-checker`,
    type: "website",
  },
};

// Metadata comes from the CMS row for this route; the object above is the
// fallback when that row is missing, unpublished, or the database is down.
export async function generateMetadata(): Promise<Metadata> {
  return getPageSEO("/tools/serp-checker", baseMetadata);
}

export default function Page() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Free SEO Tools", item: `${SITE}/tools` },
      { "@type": "ListItem", position: 3, name: "SERP Checker", item: `${SITE}/tools/serp-checker` },
    ],
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SERP Checker",
    url: `${SITE}/tools/serp-checker`,
    description:
      "Check the returned Google organic results for a keyword and country, review detected SERP features, and see a clearly labeled preview when live data is unavailable. This is a point-in-time check, not rank tracking.",
    applicationCategory: "SEO Tool",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "SearchPrex", url: SITE },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SERP_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {[breadcrumbSchema, appSchema, faqSchema].map((schema, i) => (
        <script key={i} type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main><SerpCheckerClient faqs={SERP_FAQS} /></main>
    </>
  );
}
