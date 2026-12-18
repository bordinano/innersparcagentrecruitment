"use client";

import { useState } from "react";
import Image from "next/image";

export function CEOPhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="ceo-frame">
      {failed ? (
        <div className="ceo-fallback">
          <span>SG</span>
          <small>GABRIEL VILLAMOR LIBACAO JR. · CEO</small>
        </div>
      ) : (
        <Image
          src="/CEO.png"
          alt="Gabriel Villamor Libacao Jr., CEO of InnerSPARC Realty Corporation"
          fill
          sizes="(max-width:700px) 90vw, 500px"
          className="ceo-photo"
          onError={() => setFailed(true)}
        />
      )}
      <span className="photo-caption">FOUNDER · MENTOR · #IGNITETHEFLAME</span>
    </div>
  );
}