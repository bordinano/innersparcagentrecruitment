"use client";

import { motion } from "framer-motion";
import { CTA, UrgencyTimer } from "@/app/components";
import { reveal } from "@/app/lib/campaign-data";

export function Hero({ onOpenForm }: { onOpenForm: () => void }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
          <h1 id="hero-title">
            May work ka na? Good. <em>&apos;Wag mo nang i-resign</em> — subukan muna kung kaya mo.
          </h1>
          <p className="hero-lead">
            Interesado ka sa real estate pero hindi ready mag-all-in?
            Simulan mo sa free guide. 15 mins basahin sa phone mo. Tapos you decide.
          </p>

          <div className="hero-timer-cta">
            <UrgencyTimer expiresInMinutes={5} size="compact" label="Free blueprint — available today lang" />
            <CTA onClick={onOpenForm} className="hero-cta">
              I-download ko na ang Free Blueprint
            </CTA>
          </div>
          <p className="hero-micro">
            Libre ang guide <b>•</b> Download link lalabas agad pagkatapos mag-submit
          </p>
        </motion.div>

        
      </div>
    </section>
  );
}