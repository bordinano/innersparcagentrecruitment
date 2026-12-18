"use client";

import { CTA } from "./CTA";

interface MidCTAProps {
  onOpenForm: () => void;
}

export function MidCTA({ onOpenForm }: MidCTAProps) {
  return (
    <section className="mid-cta" aria-label="Kunin ang Free Blueprint">
      <div className="container mid-cta-inner">
        <div>
          <span className="eyebrow">
            <i /> GUSTO MO BANG MAKITA ANG GUIDE?
          </span>
          <h2>
            Baka makatulong ang guide na ito sa <em>unang hakbang mo.</em>
          </h2>
        </div>
        <CTA onClick={onOpenForm} className="mid-cta-button">
          Kunin ang Free Blueprint
        </CTA>
      </div>
    </section>
  );
}