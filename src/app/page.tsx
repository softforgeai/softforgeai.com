import type { Metadata } from "next";
import {
  CapabilitiesStrip,
  Hero,
  Process,
  SelectedWork,
  ServicesOverview,
  TechStack,
  WhatWeDo,
  WhyUs,
} from "@/components/sections/home";
import { FinalCta } from "@/components/sections/FinalCta";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FaqSection } from "@/components/sections/FaqSection";
import { homeFaqs } from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesStrip />
      <WhatWeDo />
      <ServicesOverview />
      <WhyUs />
      <SelectedWork />
      <Process />
      <EngagementModels />
      <TechStack />
      <FaqSection faqs={homeFaqs} title="Questions founders ask us." />
      <FinalCta />
    </>
  );
}
