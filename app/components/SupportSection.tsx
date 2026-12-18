"use client";

import { motion } from "framer-motion";
import { supportItems, reveal } from "@/app/lib/campaign-data";

export function SupportSection() {
  return (
    <section className="section support-section" aria-labelledby="support-title">
      <div className="container support-layout">
        <div className="support-intro">
          <span className="eyebrow">
            <i /> KUNG TUTULOY KA, MAY TEAM KANG MATATANUNGAN
          </span>
          <h2 id="support-title">
            Hindi mo kailangang <em>mag-isa sa proseso.</em>
          </h2>
          <p>
            Tanungin ang team kung ano ang aktuwal na available, paano ito gumagana, at
            kung kasya sa oras at goals mo.
          </p>
        </div>
        <div className="support-grid">
          {supportItems.map((item, i) => (
            <motion.div
              className="support-item"
              key={item}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <span>✓</span>
              <b>{item}</b>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}