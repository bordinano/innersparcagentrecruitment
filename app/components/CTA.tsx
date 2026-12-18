"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

interface CTAProps {
  children?: React.ReactNode;
  className?: string;
  onClick: () => void;
  style?: CSSProperties;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function CTA({ children = "Kunin ang Free Blueprint", className = "", onClick, style, variant = 'primary' }: CTAProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`cta cta--${variant} ${className}`}
      style={style}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {children}
      <span aria-hidden="true">→</span>
    </motion.button>
  );
}