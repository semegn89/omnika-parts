import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProductCoverage } from "@/components/home/ProductCoverage";
import { WhyOmnika } from "@/components/home/WhyOmnika";

export const metadata: Metadata = {
  title: "Automotive parts supply across Europe & Canada",
  description:
    "OEM and aftermarket automotive parts sourcing for the EU and Canada — fast quotes, no public catalog.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ProductCoverage />
      <WhyOmnika />
      <CtaBanner />
    </>
  );
}
