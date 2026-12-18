"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LEAD_ENDPOINT, BLUEPRINT_URL, TEAM_MESSAGE_URL, PRIVACY_URL } from "@/app/lib/campaign-data";
import { UrgencyTimer } from "@/app/components";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [loading, setLoading] = useState(false);
  const [successName, setSuccessName] = useState("");
  const [error, setError] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = lastFocused.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !modalRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusables = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"])'
        )
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [isOpen, loading, onClose]);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setLoading(true);
    setError("");
    try {
      const response = await fetch(LEAD_ENDPOINT, { method: "POST", body: data });
      if (!response.ok) throw new Error("Lead request failed");
      setSuccessName(String(data.get("firstName") || "kaibigan"));
      form.reset();
      // Clear the urgency timer on successful submit
      if (typeof window !== "undefined") {
        localStorage.removeItem("blueprint_timer_expiry");
      }
    } catch {
      setError("Hindi naipadala ang details mo. Pakisubukan ulit sa ilang sandali.");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="lead-modal-backdrop"
        role="presentation"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          ref={modalRef}
          className="lead-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <button className="modal-close" type="button" aria-label="Isara ang form" onClick={onClose}>
            ×
          </button>
          {successName ? (
            <div className="success-state">
              <span className="success-icon">✓</span>
              <span className="eyebrow">SALAMAT, {successName.toUpperCase()}!</span>
              <h3 id="modal-title">Nandito na ang guide mo.</h3>
              <p>
                I-download ang guide. Kung may tanong ka tungkol sa orientation, puwede ka
                ring mag-message sa team.
              </p>
              <a className="download-button" href={BLUEPRINT_URL} download>
                Download ang Free Blueprint <span>↓</span>
              </a>
              <a
                className="message-button"
                href={TEAM_MESSAGE_URL}
                target="_blank"
                rel="noreferrer"
              >
                Message InnerSPARC / CEO Orientation <span>↗</span>
              </a>
            </div>
          ) : (
            <>
              <span className="eyebrow">
                <i /> LIBRE LANG MAGSIMULA
              </span>
              <h2 id="modal-title">Kunin ang Free Blueprint</h2>
              <p className="modal-intro">
                Ilagay ang contact details mo. Pagkatapos, lalabas ang download link.
              </p>
              <form onSubmit={submitLead} className="lead-form modal-form">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="Hal. Maria"
                  required
                  minLength={2}
                  autoFocus
                />
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  placeholder="Hal. Santos"
                  required
                  minLength={2}
                />
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="ikaw@example.com"
                  required
                />
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="09XXXXXXXXX o +639XXXXXXXXX"
                  pattern="(09[0-9]{9}|\\+639[0-9]{9})"
                  title="Gamitin ang 09XXXXXXXXX o +639XXXXXXXXX."
                  required
                />
                <small className="phone-hint">
                  Gumamit ng valid na Philippine mobile number: 09XXXXXXXXX o
                  +639XXXXXXXXX.
                </small>
                {/* Honeypot: hidden from people; bots tend to fill it. */}
                <label className="consent-row" htmlFor="consent">
                  <input id="consent" name="consent" type="checkbox" value="yes" required />
                  <span>
                    Pinapayagan kong gamitin ng InnerSPARC ang contact details ko para
                    ipadala ang guide at mag-follow up tungkol sa orientation. Tingnan
                    ang <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
                      Privacy Notice
                    </a>.
                  </span>
                </label>
                <UrgencyTimer expiresInMinutes={10} size="compact" label="Form mawawala sa" />
                <button type="submit" className="cta submit-cta" disabled={loading}>
                  {loading ? "Sandali lang…" : "Kunin ang Free Blueprint →"}
                </button>
                {error && <p className="form-error" role="alert">{error}</p>}
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}