"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CTA } from "./CTA";

export function CommissionCalculator() {
  const [target, setTarget] = useState(30000);
  const [price, setPrice] = useState(3500000);
  const [split, setSplit] = useState(50);

  const dealsNeeded = Math.ceil(target / (price * (split / 100) * 0.03));
  const conversations = dealsNeeded * 4;
  const leads = Math.round(conversations * 2.5);

  return (
    <section className="section calculator-section" style={{ background: 'var(--slate)' }} aria-labelledby="calc-title">
      <div className="container">
        <div className="calculator-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3 id="calc-title" style={{ fontSize: '22px', color: 'var(--blue)', marginBottom: '8px', textAlign: 'center', fontWeight: '800' }}>
            Ilarawan mo ang potential income mo
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--muted)', textAlign: 'center', marginBottom: '24px' }}>
            Adjust the sliders. See what it takes.
          </p>

          <div className="calc-row" style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navy)', display: 'block', marginBottom: '6px' }}>
              Target monthly income: <span style={{ color: 'var(--green)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>₱{target.toLocaleString()}</span>
            </label>
            <input type="range" min="10000" max="200000" step="5000" value={target} onChange={e => setTarget(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--orange)' }} aria-label="Target monthly income" />
          </div>

          <div className="calc-row" style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navy)', display: 'block', marginBottom: '6px' }}>
              Average property price: <span style={{ color: 'var(--green)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>₱{price.toLocaleString()}</span>
            </label>
            <input type="range" min="1500000" max="15000000" step="500000" value={price} onChange={e => setPrice(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--blue)' }} aria-label="Average property price" />
          </div>

          <div className="calc-row" style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navy)', display: 'block', marginBottom: '6px' }}>
              Your commission split: <span style={{ color: 'var(--green)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>{split}%</span>
            </label>
            <input type="range" min="30" max="70" step="5" value={split} onChange={e => setSplit(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--green)' }} aria-label="Commission split percentage" />
          </div>

          <motion.div
            className="calc-result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'linear-gradient(135deg, #e8f5eb, #eef2ff)',
              border: '1px solid #d4e8da',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center'
            }}
          >
            <p style={{ fontSize: '12px', color: 'var(--green)', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Kailangan mo sa buwan:
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--blue)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>{dealsNeeded}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Deals to close</div>
              </div>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--blue)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>{conversations}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Buyer conversations</div>
              </div>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--blue)', fontFamily: 'var(--font-cinzel),Georgia,serif' }}>{leads}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Leads to follow up</div>
              </div>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--muted)', maxWidth: '300px', margin: '0 auto' }}>
              Based on 3% commission, 25% close rate. Actual results vary.
            </p>
          </motion.div>

          <CTA onClick={() => (document.querySelector('[data-lead-trigger]') as HTMLElement | null)?.click()} className="hero-cta" style={{ width: '100%', marginTop: '20px' }} data-lead-trigger>
            Get My Personalized Roadmap →
          </CTA>
        </div>
      </div>
    </section>
  );
}