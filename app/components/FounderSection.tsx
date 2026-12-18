"use client";

import { motion } from "framer-motion";
import { CEOPhoto } from "./CEOPhoto";
import { reveal } from "@/app/lib/campaign-data";

export function FounderSection() {
  return (
    <section className="section founder-section" aria-labelledby="letter-title">
      <div className="container founder-grid">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <CEOPhoto />
        </motion.div>
        <motion.div className="founder-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">
            <i /> MENSAHE NI GABRIEL VILLAMOR LIBACAO JR.
          </span>
          <h2 id="letter-title">
            Hindi kailangan <em>magaling magsalita</em> para magsimula.
          </h2>
          <p>
            May trabaho ka? Okay lang. Marami sa team namin nagsimula ganoon.
          </p>
          <p>
            Sa InnerSPARC, may <strong>roadmap sa unang 30 days, mentor na available, tools na ready gamitin</strong>.
          </p>
          <p>Kunin ang free guide. Basahin sa oras mo. Walang pressure.</p>
          <div className="signature">Gabriel</div>
          <b className="ceo-name">Gabriel Villamor Libacao Jr.</b>
          <span className="ceo-title">CEO, InnerSPARC Realty Corporation</span>
        </motion.div>
      </div>
    </section>
  );
}