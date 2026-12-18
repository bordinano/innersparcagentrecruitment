"use client";

import { CTA } from "./CTA";

interface ClosingSectionProps {
  onOpenForm: () => void;
}

export function ClosingSection({ onOpenForm }: ClosingSectionProps) {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="container closing-layout">
        <div className="closing-copy">
          <span className="eyebrow eyebrow-light">
            <i /> LIBRE LANG MAGSIMULA
          </span>
          <h2 id="closing-title">
            Basahin mo muna.<br />
            <em>Ikaw ang magdedesisyon.</em>
          </h2>
          <p>
            Pagkatapos mo mag-submit, makukuha mo agad ang 4 guides.
            Basahin sa pace mo. Kung may tanong sa team, nandito kami.
            Walang obligation na sumali.
          </p>
          <div className="closing-bullets">
            <span>✓ Mga hakbang, malinaw isa-isa</span>
            <span>✓ Puwede kahit nagsisimula ka pa lang</span>
            <span>✓ Libre ang guides</span>
          </div>
          <CTA onClick={onOpenForm} className="closing-cta-button">
            I-download ko na ang Free Blueprint
          </CTA>
        </div>
      </div>
    </section>
  );
}