// src/app/page.tsx
"use client";

import { useEffect } from "react";
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import TrustStrip from "./TrustStrip";
import ServicesPreview from "./ServicesPreview";
import LevelsPreview from "./LevelsPreview";
import PartnersStrip from "./PartnersStrip";
import Testimonials from "./Testimonials";
import ResourcesTeaser from "./ResourcesTeaser";
import LeadStrip from "./LeadStrip";
import ContactForm from "./contact/ContactForm";

export default function Page() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) {
      sessionStorage.setItem("ref", ref);
      window.dispatchEvent(new Event("open-consult"));
    }
  }, []);

  return (
    <main className="bg-white text-slate-900">
      <Hero />
      <AboutUs />
      <TrustStrip />
      <ServicesPreview />
      <LevelsPreview />
      <PartnersStrip />
      <Testimonials />
      <ResourcesTeaser />
      <LeadStrip />
      <ContactForm />
    </main>
  );
}
