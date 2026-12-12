import type { Metadata } from "next";
import Link from "next/link";
import SerpCheckerClient from "@/app/tools/serp-checker/SerpCheckerClient";
import { SERP_FAQS } from "@/app/tools/serp-checker/page";

const SITE = "https://www.searchprex.com";
const PAGE_URL = `${SITE}/resources/solution/serp-checker`;

export const metadata: Metadata = {
  title: "Free SERP Checker: Google Rankings by Keyword & Country",
  description:
    "Check Google results for up to five keywords in a selected country. Review returned organic results, SERP features, and whether your domain appears in the top 100. Free, no signup.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-US": PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Free SERP Checker: Google Rankings by Keyword & Country | SearchPrex",
    description: "Check Google results for up to five keywords in a selected country. Review returned results and SERP features, free and without signup.",
    url: PAGE_URL,
    type: "website",
  },
};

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

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SearchPrex SERP Checker",
    applicationCategory: "SEOApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "A free point-in-time checker for Google organic results by keyword and selected country. Live results depend on provider availability; preview results are labeled and are not measured rankings.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SerpCheckerClient faqs={SERP_FAQS} />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-neutral-950">How to use this SERP checker</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
          <li>Enter the domain you want to check, add up to five search terms, and choose the target country.</li>
          <li>Run the check and review the returned organic results, your domain’s position when found, and available SERP features.</li>
          <li>If the result says “Not measured,” the live provider did not return ranking data; do not treat the preview example as a real position.</li>
        </ol>
        <p className="mt-5 text-sm leading-6 text-slate-700">
          This is a single search snapshot, not rank history. For a technical review, use the{" "}
          <Link href="/resources/technical-seo-checklist" className="font-semibold text-neutral-950 underline underline-offset-2">technical SEO audit checklist</Link>; to group query and URL performance inside Search Console, open the{" "}
          <Link href="/resources/gsc-regex-library" className="font-semibold text-neutral-950 underline underline-offset-2"> GSC regex library</Link>.
        </p>
      </section>
    </>
  );
}
