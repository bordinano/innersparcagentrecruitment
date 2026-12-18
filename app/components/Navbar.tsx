"use client";

import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { CTA } from "./CTA";

interface NavbarProps {
  onOpenForm: () => void;
}

export function Navbar({ onOpenForm }: NavbarProps) {
  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <Logo />
          <nav aria-label="Pangunahing aksyon">
            <CTA onClick={onOpenForm} className="nav-cta">
              Kunin ang Free Blueprint
            </CTA>
          </nav>
        </div>
      </header>
      <motion.button
        type="button"
        className="sticky-mobile-cta"
        onClick={onOpenForm}
        whileTap={{ scale: 0.98 }}
      >
        Kunin ang Free Blueprint <span>→</span>
      </motion.button>
    </>
  );
}