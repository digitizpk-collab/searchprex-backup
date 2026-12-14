import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Check, Filter, MapPin, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import ClevelandIntakeReviewForm from "@/components/locations/ClevelandIntakeReviewForm";
import { Breadcrumb } from "@/components/layout";
import { SITE, organizationRef, websiteRef } from "@/lib/site-schema";

const PAGE_URL = `${SITE}/locations/ohio/cleveland/intake-efficiency`;
const TITLE = "Cleveland Law Firm Intake Efficiency | SearchPrex";
const DESCRIPTION = "Cleveland law firms: plan intake workflows for PPC and Meta leads, firm-approved WhatsApp, SMS and email follow-up, plus mobile updates for your team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "SearchPrex", type: "website", locale: "en_US" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const steps = [
  { icon: Filter, title: "Capture and filter enquiries", body: "Bring eligible leads from paid search and Meta campaigns into a workflow using the firm's agreed practice-area, location and routing criteria." },
  { icon: ShieldCheck, title: "Review the workflow first", body: "During the initial rollout, the firm reviews and approves qualification rules, message templates, timing and escalation paths before automated follow-up is enabled." },
  { icon: MessageCircle, title: "Follow up through approved channels", body: "After approval, configured automation can contact prospective clients by WhatsApp, SMS and email according to the firm's instructions." },
  { icon: Smartphone, title: "Keep the team informed", body: "Mobile notifications can keep attorneys and staff aware of lead and follow-up activity, with the firm's team able to review and take over." },
];

const faq = [
  ["What is intake efficiency for a Cleveland law firm?", "It is a planned process for receiving, filtering and following up with enquiries so the firm's team can see what needs attention. The exact rules and channels are agreed with each firm."],
  ["Does the workflow contact every lead automatically?", "No universal rule is assumed. The firm reviews the qualification criteria, message templates, timing and escalation rules during the initial approval period. Automation follows only the workflow the firm approves."],
  ["Which channels can be included?", "The proposed workflow can include WhatsApp, SMS and email. Channel availability, consent language and operating details are confirmed with the firm before activation."],
  ["Does the AI call operator make legal decisions?", "No. Call handling is a separately scoped part of the solution. Case acceptance and legal decisions stay with the firm's attorneys."],
  ["Who provides the solution?", "SearchPrex plans the local intake workflow for Cleveland and Cuyahoga County firms. Codesloci is the intake-efficiency technology partner, and Alfa Tech supports the AI call-operator component."],
  ["Which areas can the service support?", "Planning is focused on Cleveland and Cuyahoga County, including nearby communities such as Lakewood, Parma, Euclid, Beachwood, Shaker Heights and Westlake, where the firm serves clients."],
];

export default function ClevelandIntakeEfficiencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${PAGE_URL}#webpage`, url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: "en-US", isPartOf: websiteRef, about: { "@id": `${PAGE_URL}#service` } },
      { "@type": "Service", "@id": `${PAGE_URL}#service`, name: "Cleveland law firm intake workflow planning", serviceType: "Law firm intake efficiency planning", description: DESCRIPTION, url: PAGE_URL, provider: organizationRef, areaServed: [{ "@type": "City", name: "Cleveland", containedInPlace: { "@type": "State", name: "Ohio" } }, { "@type": "AdministrativeArea", name: "Cuyahoga County" }] },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE}/locations` }, { "@type": "ListItem", position: 3, name: "Cleveland, Ohio", item: `${SITE}/locations/ohio/cleveland` }, { "@type": "ListItem", position: 4, name: "Intake Efficiency", item: PAGE_URL }] },
      { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };

  return (
    <main className="bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Locations", href: "/locations" }, { label: "Cleveland, OH", href: "/locations/ohio/cleveland" }, { label: "Intake Efficiency" }]} />
      </div>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#071c45] via-[#103b82] to-[#082352] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-100"><MapPin className="h-3.5 w-3.5" /> Cleveland &amp; Cuyahoga County</p>
            <h1 className="!text-white mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">Law Firm Intake Efficiency in Cleveland, Ohio</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">A firm-approved first-response workflow for solo attorneys and law firms: filter paid enquiries, coordinate follow-up and keep your team informed while your attorneys stay in control.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#request-review" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-300 px-6 py-3 text-sm font-extrabold text-blue-950 shadow-lg transition hover:bg-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Request a Cleveland workflow review <ArrowRight className="h-4 w-4" /></a>
              <a href="https://youtu.be/ByAJNZVSAu4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">View the intake demo</a>
            </div>
            <p className="mt-4 text-sm text-blue-100">Designed by SearchPrex with Codesloci and Alfa Tech as delivery partners.</p>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white p-5 text-slate-900 shadow-2xl sm:p-7">
            <h2 className="text-xs font-extrabold uppercase tracking-[.14em] text-blue-900">How the workflow is planned</h2>
            <ol className="mt-5 space-y-5">
              {steps.map(({ icon: Icon, title, body }, index) => <li key={title} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-900"><Icon className="h-5 w-5" /></span><div><h3 className="text-sm font-bold">{index + 1}. {title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p></div></li>)}
            </ol>
            <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
              {[ ["Local strategy", "SearchPrex"], ["Intake technology", "Codesloci"], ["AI call-operator support", "Alfa Tech"] ].map(([label, name]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-sm font-extrabold">{name}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">A practical intake process</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">More visibility from first enquiry to team follow-up</h2><p className="mt-4 leading-relaxed text-slate-600">For a Cleveland law firm, intake should make it clear what came in, which firm-approved rule applies, what follow-up happened and when a person should step in. Setup is planned around the firm's own service areas and capacity.</p><Link href="/locations/ohio/cleveland" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-900 underline decoration-blue-300 underline-offset-4">Explore Cleveland law firm SEO and local visibility <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="grid gap-4 sm:grid-cols-2">{[
            ["Paid lead sources", "Plan handling for enquiries from PPC and Meta campaigns using the criteria the firm approves."],
            ["Approval before automation", "Use an initial review period to agree on filtering rules, messages, timing and escalation."],
            ["WhatsApp, SMS and email", "Configure follow-up channels to fit the firm's workflow and reviewed consent requirements."],
            ["Attorney notifications", "Keep attorneys and staff aware of lead activity through mobile notifications and status updates."],
          ].map(([title, body]) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-800"><Check className="h-5 w-5" /></span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Built around the local market</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight">Cleveland and Cuyahoga County law firm intake</h2><p className="mt-4 leading-relaxed text-slate-600">We plan for firms serving Cleveland and nearby communities, including Lakewood, Parma, Euclid, Beachwood, Shaker Heights and Westlake. Coverage and routing are set according to where your firm actually accepts clients.</p></div>
          <div className="mt-6 flex flex-wrap gap-2">{["Cleveland", "Lakewood", "Parma", "Euclid", "Beachwood", "Shaker Heights", "Westlake"].map((area) => <span key={area} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{area}</span>)}</div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm"><Link href="/blog/ohio-rule-7-3-ai-legal-intake-compliance" className="font-semibold text-blue-900 underline underline-offset-4">Read our Ohio legal intake guide</Link><Link href="/blog/cuyahoga-county-law-firm-seo-vs-ppc-roi" className="font-semibold text-blue-900 underline underline-offset-4">SEO and PPC planning in Cuyahoga County</Link><Link href="/services/law-firm-seo" className="font-semibold text-blue-900 underline underline-offset-4">Law firm SEO services</Link><Link href="/intake-assistant" className="font-semibold text-blue-900 underline underline-offset-4">See the separate website chat assistant demo</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Cleveland law firm intake efficiency FAQs</h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">{faq.map(([q, a]) => <article key={q} className="py-5"><h3 className="font-bold">{q}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p></article>)}</div>
      </section>

      <section id="request-review" className="bg-[#071c45] px-4 py-14 text-white sm:px-6 lg:py-16">
        <div className="mx-auto max-w-5xl"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-wider text-blue-200">Cleveland workflow review</p><h2 className="!text-white mt-2 text-3xl font-extrabold sm:text-4xl">Discuss your firm&apos;s first-response workflow</h2><p className="mt-3 leading-relaxed text-blue-100">Share your website and work email. We&apos;ll use them to understand your intake setup and follow up about a Cleveland-focused workflow review.</p></div><div className="mt-8"><ClevelandIntakeReviewForm /></div><p className="mt-5 text-center text-xs text-blue-200">No response-time, case-acceptance or revenue outcome is guaranteed. The workflow is scoped with your firm before activation.</p></div>
      </section>
    </main>
  );
}
