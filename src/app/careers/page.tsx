import type { Metadata } from "next";
import { PageHero } from "@/sections/page-hero";
import { HiringSection } from "@/sections/home/hiring";

export const metadata: Metadata = {
  title: "Contract opportunities",
  description: "Express interest in machine learning contract work at Protomation.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return <><PageHero title="Contract opportunities at Protomation">See the role and send an expression of interest.</PageHero><HiringSection /></>;
}
