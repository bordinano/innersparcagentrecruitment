"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScrollProgress() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const progress = typeof document !== "undefined"
    ? (scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
    : 0;

  return (
    <motion.div
      className="scroll-progress"
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      transition={{ duration: 0.1 }}
      aria-hidden="true"
    />
  );
}