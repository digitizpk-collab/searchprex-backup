import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Accent, PageHero } from "@/components/layout";
import { color, heading, radius, text } from "@/lib/design-tokens";
import { SITE, founderRef } from "@/lib/site-schema";
import { PLAYBOOK_EVIDENCE, PLAYBOOK_STEPS } from "@/lib/ecommerce-indexing-playbook";
import PlaybookTrackedLink from "./PlaybookTrackedLink";

const PAGE_URL = `${SITE}/resources/ecommerce-indexing-playbook`;
const TITLE = "35,000-Product Indexing Playbook: 8 Steps for Large Catalogues";
const DESCRIPTION = "An eight-step ecommerce indexing recovery guide based on two WooCommerce case studies, with dated Search Console and store-dashboard evidence. Free HTML guide and PDF.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | SearchPrex`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SearchPrex",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function EcommerceIndexingPlaybookPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${PAGE_URL}#article`,
        headline: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        author: founderRef,
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@id": `${SITE}/#website` },
        articleSection: "Ecommerce SEO",
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
          { "@type": "ListItem", position: 3, name: "35,000-Product Indexing Playbook", item: PAGE_URL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${PAGE_URL}#steps`,
        name: "Eight steps in the ecommerce indexing playbook",
        numberOfItems: PLAYBOOK_STEPS.length,
        itemListElement: PLAYBOOK_STEPS.map((step, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: step.title,
          url: `${PAGE_URL}#step-${index + 1}`,
        })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-5xl px-4 pt-28 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm" style={{ color: color.muted }}>
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/resources" className="hover:underline">Resources</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: color.ink }}>Indexing Playbook</span>
        </nav>
      </div>

      <PageHero
        centered
        eyebrow="Free ecommerce SEO guide · No signup"
        title={<>The 35,000-Product <Accent>Indexing Playbook</Accent></>}
        subtitle="Eight practical steps for diagnosing and improving indexation across large ecommerce catalogues, with the dated Search Console and store-dashboard evidence from two WooCommerce case studies."
      />

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <section className={`${radius.card} mb-12 border p-6 sm:p-8`} style={{ borderColor: color.border, background: color.surface }}>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className={`${heading.h3} mb-2`} style={{ color: color.ink }}>Use the guide, then check your own data</h2>
              <p className={text.small} style={{ color: color.muted }}>
                These are results from two stores, not a forecast. Search visibility and store revenue have different causes; the sales figures below are reported as store-level observations and are not presented as SEO-only attribution.
              </p>
            </div>
            <PlaybookTrackedLink
              href="/guides/ecommerce-indexing-playbook.pdf"
              target="_blank"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800"
              eventName="playbook_pdf_click"
            >
              <Download className="h-4 w-4" aria-hidden /> Open PDF version
            </PlaybookTrackedLink>
          </div>
        </section>

        <section aria-labelledby="steps-heading" className="mb-16">
          <div className="mb-8">
            <p className={`${heading.eyebrow} mb-2`} style={{ color: color.primary }}>The method</p>
            <h2 id="steps-heading" className={heading.h2} style={{ color: color.ink }}>Eight steps, in order</h2>
            <p className={`${text.lead} mt-3 max-w-3xl`} style={{ color: color.muted }}>
              Diagnose URL groups first, make controlled template or content changes, then compare the same Search Console reports after each batch.
            </p>
          </div>

          <ol className="space-y-5">
            {PLAYBOOK_STEPS.map((step, index) => (
              <li key={step.title} id={`step-${index + 1}`} className={`${radius.card} scroll-mt-28 border bg-white p-6 sm:p-8`} style={{ borderColor: color.border }}>
                <div className="mb-3 flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className={`${heading.h3} pt-1`} style={{ color: color.ink }}>{step.title}</h3>
                </div>
                <p className={`${text.small} mb-4`} style={{ color: color.muted }}>{step.why}</p>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6" style={{ color: color.ink }}>
                  {step.do.map((action) => <li key={action}>{action}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="evidence-heading" className="mb-16">
          <div className="mb-8">
            <p className={`${heading.eyebrow} mb-2`} style={{ color: color.primary }}>Dated case evidence</p>
            <h2 id="evidence-heading" className={heading.h2} style={{ color: color.ink }}>What the two stores reported</h2>
            <p className={`${text.small} mt-3 max-w-3xl`} style={{ color: color.muted }}>
              Search Console and store-dashboard screenshots are included with the original periods. Sales figures are total store results; they do not isolate the effect of SEO work.
            </p>
          </div>

          <div className="space-y-8">
            {PLAYBOOK_EVIDENCE.map((block) => (
              <article key={block.heading} className={`${radius.card} border bg-white p-6 sm:p-8`} style={{ borderColor: color.border }}>
                <h3 className={`${heading.h3} mb-3`} style={{ color: color.ink }}>{block.heading}</h3>
                <p className={`${text.small} mb-6`} style={{ color: color.muted }}>{block.text}</p>
                <div className="grid gap-5 md:grid-cols-2">
                  {block.shots.map((shot) => (
                    <figure key={shot.file} className="overflow-hidden rounded-xl border bg-slate-50" style={{ borderColor: color.border }}>
                      <div className="relative aspect-[16/10]">
                        <Image src={`/${shot.file}`} alt={shot.caption} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-2" />
                      </div>
                      <figcaption className="border-t px-4 py-3 text-xs font-medium leading-5" style={{ borderColor: color.border, color: color.muted }}>
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${radius.card} bg-neutral-900 p-7 text-white sm:p-9`}>
          <h2 className={`${heading.h2} mb-3 text-white`}>Want a review of your catalogue?</h2>
          <p className={`${text.small} mb-6 max-w-2xl text-slate-300`}>
            Get a free review of your indexing patterns and a prioritized set of next steps. Results vary by catalogue, competition, and the underlying technical issues.
          </p>
          <div className="flex flex-wrap gap-3">
            <PlaybookTrackedLink href="/free-audit" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-neutral-950 hover:bg-slate-100" eventName="playbook_audit_cta_click">
              Request a free audit <ArrowRight className="h-4 w-4" aria-hidden />
            </PlaybookTrackedLink>
            <PlaybookTrackedLink href="/resources" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10" eventName="playbook_resources_click">
              More SEO resources <ExternalLink className="h-4 w-4" aria-hidden />
            </PlaybookTrackedLink>
          </div>
        </section>
      </div>
    </main>
  );
}
