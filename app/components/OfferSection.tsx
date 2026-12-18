"use client";

import { motion } from "framer-motion";
import { CTA, UrgencyTimer } from "@/app/components";
import { takeaways, reveal } from "@/app/lib/campaign-data";
import Image from "next/image";

interface OfferSectionProps {
  onOpenForm: () => void;
}

export function OfferSection({ onOpenForm }: OfferSectionProps) {
  return (
    <section className="section offer-section" aria-labelledby="offer-title">
      <div className="container offer-grid">
        <motion.div className="blueprint-mockup" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Image
            src="/lead-magnet/thumbnails/dreams-chance.jpg"
            alt="Your Dreams Deserve A Chance - First page preview"
            width={320}
            height={228}
            className="blueprint-thumbnail"
            loading="lazy"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
          />
        </motion.div>
        <div className="offer-copy">
          <span className="eyebrow">
            <i /> HANDA KA NA?
          </span>
          <h2 id="offer-title">
            Hindi kailangan expert ka agad.<br />
            Kailangan lang: <em>simulan mo na today.</em>
          </h2>
          <p className="section-lead">
            <strong>Isa lang ang decision. Ngayon na.</strong>
          </p>
          <div className="blueprint-takeaways">
            {takeaways.map((item, i) => (
              <motion.div
                className="takeaway"
                key={item.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span>✓</span>
                <div>
                  <b>{item.title}</b>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <CTA onClick={onOpenForm} className="offer-cta">
            I-download ko na ang Free Blueprint
          </CTA>
          <UrgencyTimer expiresInMinutes={15} />
          <small className="disclaimer">
            Guide ito para matuto, hindi pangako ng kita. Nag-iiba ang commission at
            resulta ayon sa project, transaction, at individual performance.
          </small>
        </div>
      </div>
    </section>
  );
}