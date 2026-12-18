"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pillars, awardsByYear, SHOW_TESTIMONIALS, testimonials, reveal } from "@/app/lib/campaign-data";

export function AwardsSection() {
  const [openAwards, setOpenAwards] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  return (
    <section className="section awards-section" aria-labelledby="awards-title">
      <div className="container">
        <div className="section-heading center">
          <span className="cinzel-heading">EXCELLENCE RECOGNIZED</span>
          <h2 id="awards-title">
            Mga pagkilalang pinagtrabahuhan ng team <em>sa real estate.</em>
          </h2>
          <p className="section-lead">
            Ilan ito sa mga award na natanggap ng InnerSPARC mula 2021 hanggang 2025.
            Tingnan kung paano kinilala ang team at alamin ang detalye sa orientation.
          </p>
        </div>
        <div className="pillar-grid">
          {pillars.map((pillar, i) => (
            <motion.article
              className="pillar-card"
              key={pillar.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="pillar-icon">{pillar.icon}</span>
              <h3>{pillar.title}</h3>
              <ul>
                {pillar.awards.map((award) => {
                  const [awardTitle, ...awardDetails] = award.split(/ [—·] /);
                  return (
                    <li key={award}>
                      <span className="award-mark" aria-hidden="true">✦</span>
                      <span className="award-copy">
                        <strong>{awardTitle}</strong>
                        {awardDetails.length > 0 && (
                          <small>{awardDetails.join(" · ")}</small>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p>{pillar.benefit}</p>
            </motion.article>
          ))}
        </div>
        <div className="awards-drawer">
          <button
            className="drawer-trigger"
            type="button"
            aria-expanded={openAwards}
            onClick={() => setOpenAwards(!openAwards)}
          >
            <span>
              {openAwards
                ? "Isara"
                : "Tingnan ang Kumpletong Listahan ng 19 Awards (2021–2025)"}
            </span>
            <b>{openAwards ? "−" : "+"}</b>
          </button>
          <AnimatePresence initial={false}>
            {openAwards && (
              <motion.div
                className="awards-list"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28 }}
                style={{ overflow: "hidden" }}
              >
                {Object.entries(awardsByYear).map(([year, items]) => (
                  <div className="award-year" key={year}>
                    <h3>{year}</h3>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>
                          <span>✦</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="award-disclaimer">
          Mga award at petsang ibinigay ng InnerSPARC. Maaari mong hingin sa team ang
          detalye ng bawat pagkilala.
        </p>

        {SHOW_TESTIMONIALS && (
          <>
            <div className="testimonials">
              <div className="testimonial-head">
                <span className="eyebrow">
                  <i /> KUWENTO NG MGA AGENT
                </span>
                <h3>
                  Real experiences,<br />
                  <em>in their own words.</em>
                </h3>
                <div className="testimonial-controls">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setQuoteIndex((quoteIndex + testimonials.length - 1) % testimonials.length)
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setQuoteIndex((quoteIndex + 1) % testimonials.length)}
                  >
                    →
                  </button>
                </div>
              </div>
              <div className="testimonial-card">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quoteIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="quote-mark">“</span>
                    <blockquote>{testimonials[quoteIndex].quote}</blockquote>
                    <b>{testimonials[quoteIndex].name}</b>
                    <small>{testimonials[quoteIndex].role}</small>
                  </motion.div>
                </AnimatePresence>
                <div className="quote-dots">
                  {testimonials.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      className={quoteIndex === i ? "active" : ""}
                      aria-label={`Ipakita ang testimonial ${i + 1}`}
                      onClick={() => setQuoteIndex(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="proof-note">
              Palitan ang sample quotes ng totoong, approved agent testimonials at
              actual site-tripping/team photos bago mag-publish.
            </p>
          </>
        )}
      </div>
    </section>
  );
}