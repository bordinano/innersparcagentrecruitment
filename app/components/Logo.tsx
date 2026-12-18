"use client";

import { useState } from "react";
import Image from "next/image";

interface LogoProps {
  footer?: boolean;
}

export function Logo({ footer = false }: LogoProps) {
  const [failed, setFailed] = useState(false);
  return (
    <a
      className={`brand-lockup ${footer ? "footer-brand" : ""}`}
      href="#top"
      aria-label="InnerSPARC Realty Corporation home"
    >
      {failed ? (
        <span className="brand-fallback" aria-hidden="true">
          IS
        </span>
      ) : (
        <Image
          src="/images/innersparc-logo.png"
          alt="InnerSPARC Realty Corporation torch-flame logo"
          width={130}
          height={100}
          onError={() => setFailed(true)}
        />
      )}
      <span className="brand-name">
        InnerSPARC<small>REALTY CORPORATION</small>
      </span>
    </a>
  );
}