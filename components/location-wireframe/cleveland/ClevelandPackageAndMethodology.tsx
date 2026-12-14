import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Link2,
  MapPin,
  SearchCheck,
  UserCheck,
} from "lucide-react";

const PACKAGE_GROUPS = [
  {
    title: "Audit and strategy",
    icon: ClipboardCheck,
    items: [
      "Technical website audit and prioritized SEO roadmap",
      "Google Business Profile (formerly GMB) audit",
      "Local visibility audit and competitor teardown",
      "Practice-area and service-location planning",
    ],
  },
  {
    title: "On-page and local SEO",
    icon: MapPin,
    items: [
      "On-page improvements for priority service pages",
      "Local SEO and Google Business Profile optimization",
      "Cleveland and Cuyahoga County content recommendations",
      "Local search performance tracking where available",
    ],
  },
  {
    title: "Authority and brand building",
    icon: Link2,
    items: [
      "Off-page SEO and relevant link acquisition planning",
      "Digital PR campaign planning, when included in the selected scope",
      "Brand and entity consistency recommendations",
      "Competitor link and visibility gap review",
    ],
  },
  {
    title: "AEO, GEO and AI SEO visibility",
    icon: Bot,
    items: [
      "Answer-focused content and structured data aligned to visible page facts",
      "Prompt and query research for ChatGPT, Gemini and Perplexity",
      "Bing and Microsoft Copilot visibility checks where measurable",
      "AI visibility and citation-gap recommendations, plus mention monitoring where data is available",
    ],
  },
];

const DELIVERY_STEPS = [
  {
    title: "Share the starting details",
    body: "Send your website and Google Business Profile links, priority practice areas, and the Cleveland-area communities your firm serves.",
    icon: Link2,
  },
  {
    title: "Audit the current position",
    body: "Review technical and on-page SEO, the Business Profile, local visibility, competitor activity, and the website-to-enquiry path.",
    icon: SearchCheck,
  },
  {
    title: "Agree on a practical roadmap",
    body: "Prioritize the issues and opportunities by impact, effort, and fit with your firm's goals. Confirm the scope and measures with your team.",
    icon: Compass,
  },
  {
    title: "Deliver the agreed work",
    body: "Work through the approved technical, content, local, on-page, and authority tasks. Legal and firm-specific claims stay subject to your review.",
    icon: CheckCircle2,
  },
  {
    title: "Review progress each week",
    body: "Get a weekly progress update with completed work, relevant organic and local visibility signals, open items, and next priorities, plus direct founder access during SearchPrex working hours.",
    icon: BarChart3,
  },
];

export default function ClevelandPackageAndMethodology() {
  return (
    <section id="cleveland-seo-package" className="border-y border-slate-200 bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-950">
            <UserCheck className="h-4 w-4" /> For Cleveland law firms and solo attorneys
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            What&apos;s included in a Cleveland law firm SEO package?
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg">
            Packages can combine technical, local, on-page, authority, and AI-search work for law firms serving Cleveland and Cuyahoga County. Exact deliverables depend on the selected tier and are confirmed in the written scope.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {PACKAGE_GROUPS.map(({ title, icon: Icon, items }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-white" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-slate-950">{title}</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-4xl text-center text-xs leading-5 text-slate-500">
          SearchPrex can improve site clarity and measure AI-search visibility where data is available. Search rankings, AI Overviews, citations, brand mentions, and lead volume are not guaranteed.
        </p>

        <div id="cleveland-seo-methodology" className="mt-14 scroll-mt-28 rounded-3xl bg-blue-950 p-5 text-white sm:mt-16 sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">From profile link to weekly progress</p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              How our Cleveland SEO process works
            </h3>
            <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
              The process starts with your public website and Business Profile links, establishes a baseline, then turns the audit into approved priorities and regular reporting.
            </p>
          </div>

          <ol className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {DELIVERY_STEPS.map(({ title, body, icon: Icon }, index) => (
              <li key={title} className="min-w-0 rounded-2xl border border-white/15 bg-white p-4 text-slate-900 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-950" aria-hidden="true">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold tracking-wider text-blue-800">STEP 0{index + 1}</span>
                </div>
                <h4 className="mt-4 text-base font-extrabold leading-snug text-slate-950">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">{body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-blue-100">Have your website and Google Business Profile link ready? Request a Cleveland review to start the audit.</p>
            <Link href="#reality-check" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-950 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950">
              Request a Cleveland review <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
