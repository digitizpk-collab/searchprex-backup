import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, Compass, FileCheck2, MapPin, SearchCheck } from "lucide-react";

const SELECTION_CHECKLIST = [
  {
    title: "A scope you can inspect",
    body: "Ask for the work, owners, timing, and reporting to be written down. Compare the actual deliverables with the fee, rather than relying on a ranking promise.",
    icon: FileCheck2,
  },
  {
    title: "Access and asset ownership",
    body: "Keep appropriate access to your website, Google Business Profile, analytics, Search Console, content, and lead data. Clarify what happens to each asset if the engagement ends.",
    icon: BadgeCheck,
  },
  {
    title: "Measurement tied to enquiries",
    body: "Review organic and local visibility alongside qualified calls and form submissions when tracking is configured. Rankings, traffic, and signed matters are different measures.",
    icon: BarChart3,
  },
  {
    title: "Real local and legal context",
    body: "Check that content reflects the firm's actual practice areas, Ohio rules where relevant, and the communities it serves, with legal claims reviewed by the firm.",
    icon: MapPin,
  },
];

const SEARCHPREX_STANDARDS = [
  {
    title: "Clear monthly options",
    body: "The Cleveland page lists SEO plans from $1,200 per month. Confirm the chosen scope, start date, and cancellation terms in the written agreement.",
    href: "/pricing",
    label: "Review pricing",
  },
  {
    title: "Cleveland-first planning",
    body: "Plan around relevant Cleveland and Cuyahoga County searches, with suburb targeting such as Lakewood, Parma, Euclid, Beachwood, Shaker Heights, and Westlake only where the firm genuinely serves clients.",
    href: "/services/law-firm-seo",
    label: "See law firm SEO services",
  },
  {
    title: "Founder involvement and agreed reporting",
    body: "The published plans describe direct access to founder Mubashar Sharif. Agree on the reporting measures and work cadence before the engagement begins.",
    href: "/case-studies",
    label: "Review case studies",
  },
];

export default function ClevelandAgencyGuide() {
  return (
    <section id="cleveland-agency-guide" className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-950">
            <Compass className="h-4 w-4" /> A practical guide for law firms
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Choosing a Cleveland SEO agency with confidence
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg">
            If a past SEO engagement left you unsure what was done or whether it helped, start with access, a clear baseline, and a written scope. These checks can help Cleveland and Cuyahoga County firms compare legal marketing and law firm SEO services on practical terms.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {SELECTION_CHECKLIST.map(({ title, body, icon: Icon }, index) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-white" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-800">Check 0{index + 1}</p>
                  <h3 className="mt-1 text-lg font-bold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid min-w-0 gap-8 2xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] 2xl:items-start">
          <div className="min-w-0 rounded-3xl bg-blue-950 p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">When the last agency disappointed</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">Exhausted by previous SEO agencies?</h3>
            <p className="mt-4 text-sm leading-6 text-blue-50 sm:text-base">
              Reset with evidence and access. Ask for a review of the current site, analytics, Search Console, local profile, and lead path; then agree what to fix first and how progress will be reported. SearchPrex offers a complimentary Cleveland review through the <Link className="font-semibold text-white underline decoration-blue-300 underline-offset-4" href="/free-audit">free SEO audit request</Link>.
            </p>
            <Link href="/free-audit" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-blue-950 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950">
              Request a review <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="min-w-0">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800">What SearchPrex puts on the table</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">A clear local SEO plan, with practical limits.</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
                The engagement should fit the firm&apos;s services, capacity, and service area. No SEO provider can promise a specific Google position, AI citation, or number of signed cases.
              </p>
            </div>
            <div className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {SEARCHPREX_STANDARDS.map((item) => (
                <article key={item.title} className="p-5 sm:p-6">
                  <h4 className="font-bold text-slate-950">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-6 text-slate-700">{item.body}</p>
                  <Link href={item.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 underline underline-offset-4 hover:text-blue-700">
                    {item.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div id="cleveland-ai-search" className="mt-10 scroll-mt-28 rounded-3xl border border-blue-200 bg-white p-6 sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                <SearchCheck className="h-4 w-4" /> SEO, AEO &amp; GEO for Cleveland firms
              </div>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Make your legal expertise easier to understand across search
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
                Google AI Overviews, ChatGPT, and Gemini may surface pages that are accessible, useful, clearly sourced, and easy to interpret. SearchPrex can help organize practice-area information, answer real client questions, keep business details consistent, and use structured data that matches the visible page. These steps support discoverability; they cannot guarantee a mention, citation, or placement in an AI answer.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
                For local intent, make coverage specific and accurate: Cleveland and the Cuyahoga County communities the firm serves, such as Lakewood, Parma, Euclid, Beachwood, Shaker Heights, or Westlake. Build a distinct local page only when the firm can provide useful, location-specific information. Akron is in Summit County and should be scoped separately.
              </p>
            </div>
            <Link href="/ai-search" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 lg:self-center">
              Explore AI search optimization <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-5 text-sm">
            <Link href="/services/law-firm-seo" className="font-semibold text-blue-900 underline underline-offset-4">Law firm SEO services</Link>
            <Link href="/services/law-firm-seo/google-business-profile-for-lawyers" className="font-semibold text-blue-900 underline underline-offset-4">Google Business Profile for lawyers</Link>
            <a href="#cleveland-intake-efficiency" className="font-semibold text-blue-900 underline underline-offset-4">Cleveland intake-efficiency solution</a>
          </div>
        </div>
      </div>
    </section>
  );
}
