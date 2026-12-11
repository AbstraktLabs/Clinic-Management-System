"use client";

import { useEffect } from "react";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Values from "./components/Values";
import Emergency from "./components/Emergency";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Doctors from "./components/Doctors";
import BrushingHighlight from "./components/BrushingHighlight";
import ClosingCta from "./components/ClosingCta";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import { getOrganizationBySlug } from "@/lib/api";

const ORG_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG;

export default function Home() {
  useEffect(() => {
    async function ensureOrgName() {
      let existing: string | null = null;
      try {
        existing = localStorage.getItem("orgname");
      } catch {
        // Storage can be unavailable (private mode); the name is optional.
      }
      if (existing) return;

      if (!ORG_SLUG) {
        console.error("No organization slug configured for this deployment.");
        return;
      }

      try {
        const { data: responseBody } = await getOrganizationBySlug(ORG_SLUG);
        if (responseBody?.success && responseBody.data?.organization?.name) {
          localStorage.setItem("orgname", responseBody.data.organization.name);
        }
      } catch (err) {
        console.error("Failed to fetch organization name:", err);
      }
    }
    ensureOrgName();
  }, []);

  return (
    <main id="main-content" className="dental-home">
      <Hero />
      <Welcome />
      <Values />
      <Emergency />
      <Testimonials />
      <Services tenantSlug={ORG_SLUG} />
      <BeforeAfterSlider
        beforeImage="/images/before-after/before.png"
        afterImage="/images/before-after/after.png"
        beforeLabel="Before"
        afterLabel="After"
      />
      <Steps />
      <Pricing />
      <Doctors tenantSlug={ORG_SLUG} />
      <BrushingHighlight />
      <ClosingCta />
      <Faq />
      <Contact />
    </main>
  );
}
