"use client";

import { motion } from "framer-motion";
import { mythBusters, reveal } from "@/app/lib/campaign-data";

export function PainSection() {
  return (
    <section className="section pain-section" aria-labelledby="pain-title">
      <div className="container">
        <div className="section-heading center">
          <span className="eyebrow">
            <i /> MYTHS NA HINDI NA TOtoo
          </span>
          <h2 id="pain-title">Alam mo ba ang <em>reality?</em></h2>
        </div>
        <div className="pain-grid">
          {mythBusters.map((item, i) => (
            <motion.article
              key={item.myth}
              className={`pain-card pain-card-${i % 2}`}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="pain-icon" aria-hidden="true">{item.icon}</span>
              <h3 className="myth-title"><s>{item.myth}</s></h3>
              <p className="reality-text">{item.reality}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}