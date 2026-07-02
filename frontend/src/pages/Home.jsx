import React from "react";
import {
  HeroSection,
  TrustStrip,
  ServicesSection,
  CompanyOverviewSection,
  WhyChooseUsSection,
  MccOverviewSection,
  WorkflowSection,
  ClientsSection,
  NewsSection,
  CtaSection,
  HomepageDirectorySection
} from "./HomeSections";
import SpecDivider from "../components/SpecDivider";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SpecDivider index="01/10" label="Trust signals" />
      <TrustStrip />
      <SpecDivider index="02/10" label="Delivery lanes" />
      <ServicesSection />
      <SpecDivider index="03/10" label="Operating model" />
      <CompanyOverviewSection />
      <SpecDivider index="04/10" label="Why choose us" />
      <WhyChooseUsSection />
      <SpecDivider index="05/10" label="MCC overview" />
      <MccOverviewSection />
      <SpecDivider index="06/10" label="Field notes" />
      <WorkflowSection />
      <SpecDivider index="07/10" label="Clients" align="right" />
      <ClientsSection />
      <SpecDivider index="08/10" label="News &amp; updates" />
      <NewsSection />
      <SpecDivider index="09/10" label="Contact" align="right" />
      <CtaSection />
      <SpecDivider index="10/10" label="Quick Links" />
      <HomepageDirectorySection />
    </>
  );
}
