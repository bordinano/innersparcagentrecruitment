"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/app/lib/campaign-data";

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div>
          <span className="eyebrow">
            <i /> MAY GUSTO KA PANG LINAWIN?
          </span>
          <h2 id="faq-title">
            Okay lang.<br />
            <em>Linawin natin.</em>
          </h2>
          <p>Narito ang ilang karaniwang tanong bago ka magsimula.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className="faq-item" key={item.q}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={openFaq === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{item.q}</span>
                <b>{openFaq === i ? "−" : "+"}</b>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p>{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}