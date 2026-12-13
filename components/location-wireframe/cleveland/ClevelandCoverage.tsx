import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const CUYAHOGA_COMMUNITIES = [
  "Cleveland",
  "Lakewood",
  "Parma",
  "Euclid",
  "Beachwood",
  "Shaker Heights",
  "Westlake",
];

const LOCAL_VISUALS = [
  {
    src: "/images/locations/cleveland-legal-district.webp",
    alt: "Illustrative view of downtown Cleveland's legal district",
    title: "Downtown Cleveland",
    detail: "Local legal and civic context around the Cuyahoga County courts.",
  },
  {
    src: "/images/services/law-firm/city-cleveland-ohio-law-firm-seo.webp",
    alt: "Illustrative Cleveland downtown skyline",
    title: "Cleveland city center",
    detail: "A city-wide view for firms serving clients across Cuyahoga County.",
  },
];

export default function ClevelandCoverage() {
  return (
    <section id="cleveland-coverage" aria-labelledby="cleveland-coverage-heading" className="border-y border-slate-200 bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-900">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Cleveland &amp; Cuyahoga County
            </div>
            <h2 id="cleveland-coverage-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
              Local visibility, connected to real service areas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              SearchPrex helps law firms connect local search visibility with the communities they actually serve—and with a practical plan for handling the enquiries that follow.
            </p>
          </div>
          <Link href="#cleveland-intake-efficiency" className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
            Explore the intake solution <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 sm:px-3">
              <div>
                <h3 className="font-bold text-slate-950">Cleveland, Ohio service-area map</h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">Geographic context only; coverage is confirmed with each firm.</p>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=Cleveland%2C+Ohio" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-blue-900 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
                Open in Google Maps
              </a>
            </div>
            <div className="aspect-[4/3] min-h-64 overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[16/10] lg:min-h-[25rem]">
              <iframe
                title="Map of Cleveland, Ohio and surrounding Cuyahoga County communities"
                src="https://maps.google.com/maps?q=Cleveland%2C%20Ohio&t=m&z=10&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <ul aria-label="Example communities in Cuyahoga County" className="mt-3 flex flex-wrap gap-2 px-1 sm:px-2">
              {CUYAHOGA_COMMUNITIES.map((community) => (
                <li key={community} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:text-sm">{community}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {LOCAL_VISUALS.map((visual) => (
              <figure key={visual.src} className="group grid min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md sm:grid-cols-[0.9fr_1.1fr] lg:grid-cols-[0.85fr_1.15fr]">
                <div className="relative min-h-48 overflow-hidden bg-slate-200 sm:min-h-40">
                  <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <figcaption className="flex min-w-0 flex-col justify-center p-4 sm:p-5">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-800">Cleveland local context</p>
                  <h3 className="mt-1 text-base font-extrabold text-slate-950 sm:text-lg">{visual.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{visual.detail}</p>
                  <p className="mt-3 text-[11px] text-slate-500">Illustrative local visual</p>
                </figcaption>
              </figure>
            ))}
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-5">
              <h3 className="font-bold text-slate-950">A useful local plan is more than a map pin</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                We align practice-area pages and local search work to the firm's real coverage, then help plan how new enquiries are filtered and followed up.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
