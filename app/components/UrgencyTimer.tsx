"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface UrgencyTimerProps {
  expiresInMinutes?: number;
  size?: "default" | "compact";
  label?: string;
  onExpire?: () => void;
  persistKey?: string;
}

export function UrgencyTimer({
  expiresInMinutes = 5,
  size = "default",
  label = "Libreng blueprint — hanggang ngayon lamang",
  onExpire,
  persistKey = "blueprint_timer_expiry",
}: UrgencyTimerProps) {
  const [expiry] = useState(() => {
    if (typeof window === "undefined") return Date.now() + expiresInMinutes * 60 * 1000;
    const stored = localStorage.getItem(persistKey);
    if (stored && Number(stored) > Date.now()) return Number(stored);
    const newExpiry = Date.now() + expiresInMinutes * 60 * 1000;
    localStorage.setItem(persistKey, String(newExpiry));
    return newExpiry;
  });

  const [timeLeftMs, setTimeLeftMs] = useState(() => Math.max(0, expiry - Date.now()));

  useEffect(() => {
    if (timeLeftMs === 0) return;
    const timer = setInterval(() => {
      setTimeLeftMs((prev) => {
        const next = prev - 50; // Update every 50ms for millisecond precision
        if (next <= 0) {
          onExpire?.();
          return 0;
        }
        return next;
      });
    }, 50); // 50ms interval for smooth millisecond countdown
    return () => clearInterval(timer);
  }, [timeLeftMs, onExpire]);

  const totalSeconds = Math.floor(timeLeftMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((timeLeftMs % 1000) / 10); // Show centiseconds (00-99) for "nano" feel

  if (timeLeftMs === 0) return null;

  const baseClass = `urgency-timer ${size}`;
  const isCritical = totalSeconds < 60; // Under 1 minute = critical

  // Always show milliseconds for "nano" feel
  const showMilliseconds = true;

  return (
    <motion.div
      className={`${baseClass} ${isCritical ? "critical" : ""}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      role="timer"
      aria-live="polite"
      aria-label={`${minutes} minuto at ${seconds} segundo na natitira`}
    >
      <span className="timer-label">{label}</span>
      <span className="timer-value">
        <b>{String(minutes).padStart(2, "0")}</b>
        <span className="timer-separator">:</span>
        <b>{String(seconds).padStart(2, "0")}</b>
        {showMilliseconds && (
          <>
            <span className="timer-separator">:</span>
            <b className="timer-milliseconds">{String(milliseconds).padStart(2, "0")}</b>
          </>
        )}
      </span>
      {size === "default" && <span className="timer-hint">Pagkatapos mawawala na ito sa</span>}
    </motion.div>
  );
}