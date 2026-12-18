"use client";

import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Navbar,
  Hero,
  FounderSection,
  PainSection,
  AgitationSection,
  BridgeSection,
  OfferSection,
  AwardsSection,
  MidCTA,
  SupportSection,
  FAQSection,
  ClosingSection,
  LeadModal,
  Footer,
  PDFPreviewSection,
  CommissionCalculator,
} from "@/app/components";

export default function Home() {
  const [formOpen, setFormOpen] = useState(false);
  const lastFocused = useRef<HTMLElement | null>(null);

  function openLeadForm() {
    lastFocused.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setFormOpen(true);
  }

  function closeLeadForm() {
    setFormOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Lumaktaw sa pangunahing content
      </a>
      <Navbar onOpenForm={openLeadForm} />
      <main id="main-content">
        <Hero onOpenForm={openLeadForm} />
        <FounderSection />
        <PainSection />
        <AgitationSection />
        <BridgeSection />
        <OfferSection onOpenForm={openLeadForm} />
        <CommissionCalculator />
        <PDFPreviewSection onOpenForm={openLeadForm} />
        <AwardsSection />
        <MidCTA onOpenForm={openLeadForm} />
        <SupportSection />
        <FAQSection />
        <ClosingSection onOpenForm={openLeadForm} />
      </main>
      <AnimatePresence>
        {formOpen && (
          <LeadModal isOpen={formOpen} onClose={closeLeadForm} />
        )}
      </AnimatePresence>
      <Footer />
    </>
  );
}