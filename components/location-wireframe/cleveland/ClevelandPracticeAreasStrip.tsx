"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PARTNERS: { name: string; role: string; detail: string; mark: string; href?: string }[] = [
  {
    name: "Codesloci",
    role: "Intake-efficiency technology partner",
    detail: "Partner for the lead-filtering and approved follow-up workflow.",
    mark: "C",
    href: "https://codesloci.com/",
  },
  {
    name: "Alfa Tech",
    role: "AI call-operator delivery partner",
    detail: "Supports delivery of the solution's AI-based call-operator system.",
    mark: "A",
  },
];

const PRACTICE_AREAS = [
  { label: "Personal injury", href: "/locations/ohio/cleveland/personal-injury" },
  { label: "Criminal defense & OVI", href: "/locations/ohio/cleveland/criminal-defense" },
  { label: "Family law & divorce", href: "/locations/ohio/cleveland/family-law" },
  { label: "Workers' compensation", href: "/locations/ohio/cleveland/workers-compensation" },
  { label: "Medical malpractice", href: "/locations/ohio/cleveland/medical-malpractice" },
];

function PartnerCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <article className="flex w-full min-w-0 items-center gap-4 rounded-2xl border border-white/70 bg-white px-5 py-5 text-slate-900 shadow-lg sm:px-6 sm:py-6">
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-xl font-black text-white ring-1 ring-blue-900">
        {partner.mark}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">{partner.name}</h3>
        <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-blue-800 sm:text-sm">{partner.role}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{partner.detail}</p>
        {partner.href && (
          <a href={partner.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-900 underline underline-offset-2 hover:text-blue-700">
            Visit Codesloci <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function ClevelandPracticeAreasStrip() {
  const partnerSliderRef = useRef<HTMLDivElement>(null);

  const movePartnerSlider = (direction: -1 | 1) => {
    const slider = partnerSliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: slider.clientWidth * direction, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="cleveland-partners-heading" className="overflow-hidden bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0a285d] via-[#103d86] to-[#082454] py-9 text-white shadow-xl sm:py-12">
          <div className="px-5 text-center sm:px-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-200">SearchPrex intake-efficiency solution</p>
            <h2 id="cleveland-partners-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Our Big Partners
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              SearchPrex plans the solution for solo attorneys and law firms in Cleveland and Cuyahoga County, with Codesloci and Alfa Tech supporting its technology and delivery.
            </p>
          </div>

          <div
            ref={partnerSliderRef}
            role="region"
            aria-label="SearchPrex intake solution partners"
            aria-roledescription="carousel"
            className="mx-auto mt-7 flex max-w-5xl snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:gap-4 sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {PARTNERS.map((partner, index) => (
              <div key={partner.name} role="group" aria-label={`${index + 1} of ${PARTNERS.length}`} aria-roledescription="slide" className="flex w-[min(86vw,31rem)] shrink-0 snap-center sm:w-[calc(50%-0.5rem)]">
                <PartnerCard partner={partner} />
              </div>
            ))}
          </div>
          <div className="mt-1 flex items-center justify-center gap-2 sm:hidden">
            <button type="button" aria-label="Previous partner" onClick={() => movePartnerSlider(-1)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="px-2 text-xs font-semibold text-white/90">Swipe to view both partners</span>
            <button type="button" aria-label="Next partner" onClick={() => movePartnerSlider(1)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-7 border-t border-white/15 px-5 pt-5 sm:px-8">
            <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-200">Related Cleveland practice areas</p>
            <nav aria-label="Cleveland law firm practice areas" className="mx-auto mt-3 flex max-w-5xl flex-wrap justify-center gap-2">
              {PRACTICE_AREAS.map((practice) => (
                <Link key={practice.href} href={practice.href} className="inline-flex min-h-10 items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm">
                  {practice.label}
                </Link>
              ))}
            </nav>
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-blue-100/90">
              Partner roles are described for this SearchPrex solution; availability and implementation scope are confirmed with each firm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
