"use client";

import React from "react";
import type { CityPage } from "@/lib/city-pages";
import ClevelandHero from "./ClevelandHero";
import ClevelandPricingTiers from "./ClevelandPricingTiers";
import ClevelandFounderBio from "./ClevelandFounderBio";
import ClevelandFaqAndCta from "./ClevelandFaqAndCta";
import ClevelandCoverage from "./ClevelandCoverage";
import ClevelandPpcVsSeoTable from "./ClevelandPpcVsSeoTable";
import LocationLocalCaseStudies from "../LocationLocalCaseStudies";
import ClevelandPracticeDesksGrid from "./ClevelandPracticeDesksGrid";
import ClevelandCodeslociTrialCard from "./ClevelandCodeslociTrialCard";
import ClevelandPracticeAreasStrip from "./ClevelandPracticeAreasStrip";
import ClevelandAgencyGuide from "./ClevelandAgencyGuide";
import CityGbpChecklistStrip from "../CityGbpChecklistStrip";
import ClevelandPackageAndMethodology from "./ClevelandPackageAndMethodology";

interface ClevelandWireframeViewProps {
  page: CityPage;
}

export default function ClevelandWireframeView({ page }: ClevelandWireframeViewProps) {
  return (
    <div className="w-full bg-white font-sans text-slate-900 selection:bg-neutral-900 selection:text-white">
      <ClevelandHero />
      <ClevelandCodeslociTrialCard />
      <ClevelandPracticeDesksGrid />
      <ClevelandCoverage />
      <CityGbpChecklistStrip city={page.city} />
      <LocationLocalCaseStudies page={page} showIndependentProfiles={false} />
      <ClevelandAgencyGuide />
      <ClevelandFounderBio />
      <ClevelandPackageAndMethodology />
      <ClevelandPricingTiers />
      <ClevelandPpcVsSeoTable />
      <ClevelandFaqAndCta faqs={page.faqs} />
      <ClevelandPracticeAreasStrip />
    </div>
  );
}
