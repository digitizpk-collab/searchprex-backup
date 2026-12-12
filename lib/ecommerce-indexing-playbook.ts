export type PlaybookStep = {
  title: string;
  why: string;
  do: string[];
};

export type PlaybookEvidence = {
  heading: string;
  text: string;
  shots: Array<{ file: string; caption: string }>;
};

export const PLAYBOOK_STEPS: PlaybookStep[] = [
  {
    title: "Diagnose it in Search Console first",
    why: "Find the affected page groups before changing templates or crawl rules. A template-level issue can affect many URLs, so start by grouping examples by page type.",
    do: [
      "Open Indexing > Pages. Note the counts for “Discovered – currently not indexed” (found, not yet crawled) and “Crawled – currently not indexed” (crawled, then left out).",
      "Export example URLs for each status and group them by template: product, brand, category, tag, filter, or search URLs.",
      "Record the current indexed-page count and the date. Use the same report and date range when you measure changes later.",
    ],
  },
  {
    title: "Review crawlable URL patterns",
    why: "Sort, filter, search, and cart parameters can multiply the number of crawlable URLs on a large catalogue. Decide which patterns deserve crawling and indexation before blocking them.",
    do: [
      "Inventory parameter URLs such as ?orderby=, ?filter_…, ?s=, and ?add-to-cart=, then decide which combinations have useful search demand.",
      "For duplicates, use the preferred canonical URL and consistent internal links. A canonical is a hint, not a guarantee that Google will select it.",
      "Do not blanket-block valuable landing pages. Robots.txt prevents fetching; it does not reliably remove an already indexed URL or let Google read its canonical or noindex tag.",
    ],
  },
  {
    title: "Keep the sitemap focused",
    why: "A sitemap should help search engines discover the canonical pages you want indexed, with each listed URL returning successfully.",
    do: [
      "Include canonical, indexable URLs that return 200; exclude redirects, noindex pages, and duplicate variants.",
      "Separate products, brands, categories, and posts where practical so you can compare indexation by page type.",
      "Submit the sitemap in Search Console and compare submitted URLs with indexed URLs after each change batch.",
    ],
  },
  {
    title: "Improve thin or duplicate product copy in batches",
    why: "Pages with little unique value can be difficult to distinguish from manufacturer or sibling-page copy. Prioritize the templates and URL groups identified in the diagnosis.",
    do: [
      "Start with brand and category pages that can help users navigate to relevant products.",
      "Then prioritize products that already receive impressions. Keep factual specifications tied to product data and write descriptions around real buyer comparisons.",
      "Publish a measured batch, then review the same Search Console reports before starting the next one. On the two stores shown here, content work was carried out in batches with SearchPrex's content autopilot (now part of NicheSEO Pro).",
    ],
  },
  {
    title: "Fix speed and structure at the template",
    why: "A template-level issue can affect many product, category, or brand pages. Fixes still need to be checked across representative URLs and devices.",
    do: [
      "Run a product, category, and brand page through PageSpeed Insights on mobile. Investigate template-level scripts, oversized images, and layout shifts.",
      "Make the page purpose clear: show the product name, relevant specifications, price, and availability in the rendered page.",
    ],
  },
  {
    title: "Link the catalogue deliberately",
    why: "Orphan pages are harder for both visitors and crawlers to discover. Useful internal links also explain how products, brands, and categories relate.",
    do: [
      "Link brands to relevant categories and products, categories to relevant brands, and products back to their useful parent pages.",
      "Find URLs that appear in the sitemap but receive no internal links, then add a link from a genuinely related page where it helps visitors.",
    ],
  },
  {
    title: "Use one accurate set of structured data",
    why: "Product data should agree with the page content. Duplicate or contradictory markup can create validation and eligibility problems.",
    do: [
      "Generate Product, Offer (including price and availability), and BreadcrumbList data from a consistent source that matches the visible page.",
      "After theme or plugin changes, inspect representative pages with Google's Rich Results Test and Search Console enhancement reports where available.",
    ],
  },
  {
    title: "Measure changes in batches",
    why: "Indexing outcomes depend on crawling, page quality, and Google's selection. Keep a dated record so you can see what changed after each release.",
    do: [
      "Keep internal links and sitemaps current. Use URL Inspection requests selectively for important changed URLs.",
      "Google's Indexing API is limited to eligible job-posting and livestream content; do not use it to submit product pages.",
      "Review the Pages report weekly and record counts, example URLs, deployed changes, and measurement dates.",
    ],
  },
];

export const PLAYBOOK_EVIDENCE: PlaybookEvidence[] = [
  {
    heading: "SMK Store — monthly net sales, April vs June 2026",
    text: "A 35,000-product WooCommerce store. The store dashboard reported net sales of $5,832.02 in April and $19,100.71 in June 2026 (+227%). These are total store figures, not country-level results. The comparison shows timing alongside the SEO work; it does not isolate SEO as the cause of the sales change.",
    shots: [
      { file: "images/proof/smk-revenue-before-v2.png", caption: "April 2026 · net sales $5,832.02" },
      { file: "images/proof/smk-revenue-after-v2.png", caption: "June 2026 · net sales $19,100.71" },
    ],
  },
  {
    heading: "Michigan Sports & Outdoor — the setback and the recovery",
    text: "The store peaked in March 2026, then lost indexed pages to roughly 3,000. After the work was repeated in batches, Search Console showed 11,549 indexed pages by 25 July 2026, including 3,723 newly indexed between 11 and 25 July. US clicks were 224 from 1 April to 12 June and 322 from 13 June to 29 August 2026; CTR was 3.7% and 5.1% for those respective periods.",
    shots: [
      { file: "images/proof/mso-gsc-indexing-full.png", caption: "Search Console page indexing · ~3,000 to 11,549 (18 May–25 Jul 2026)" },
      { file: "images/clicks-comaprsion-after-run-mso-autopilot.PNG", caption: "US performance · 1 Apr–12 Jun vs 13 Jun–29 Aug 2026" },
    ],
  },
  {
    heading: "Michigan Sports & Outdoor — store revenue during recovery",
    text: "The WooCommerce dashboard showed net sales of $0.00 on 20 July 2026, $206.63 on 6 August, and $523.49 month to date on 25 September. These are dated store-level observations during the recovery period; they do not establish that indexing changes alone caused the revenue movement.",
    shots: [
      { file: "images/proof/mso-revenue-1-jul20-v2.png", caption: "20 Jul 2026 · $0.00 this month" },
      { file: "images/proof/mso-revenue-2-aug06-v2.png", caption: "6 Aug 2026 · $206.63 this month" },
      { file: "images/proof/mso-revenue-3-sep25-v2.png", caption: "25 Sep 2026 · $523.49 month to date" },
    ],
  },
];
