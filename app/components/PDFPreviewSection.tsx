"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CTA } from "./CTA";
import { reveal } from "@/app/lib/campaign-data";
import Image from "next/image";

const pdfPreviews = [
  {
    id: "agent-101",
    title: "Real Estate Agent 101",
    subtitle: "Ang simula ng lahat",
    description: "Walang alam sa real estate? Ito ang unang aklat na kailangan mo basahin. Mula sa basic terminology, licensing basics, hanggang sa unang hakbang ng pagbebenta—malinaw, direct, at walang fluff.",
    highlights: [
      "Ano ba talaga ang ginagawa ng real estate agent",
      "Licensing at legal requirements (RESA/RA 9646) nang madaling intindihin",
      "Anatomiya ng isang transaction: buyer → site visit → reservation → closing",
      "Kung paano kumikita ang agent: commission structure nang buo"
    ],
    color: "#222689",
    gradient: "linear-gradient(135deg,#222689 0%,#343db4 100%)",
    pages: "24 pages",
    cta: "Simulan dito",
    thumbnail: "/lead-magnet/thumbnails/agent-101.jpg"
  },
  {
    id: "digital-agent",
    title: "The Digital Real Estate Agent",
    subtitle: "Benta nang hindi nagpapawis",
    description: "Ang buyers nandito na sa online. Ikaw? Master the art ng paggamit ng social media, messaging apps, at digital tools para humanap ng leads, mag-follow up, at mag-close—kahit nasa bahay ka lang.",
    highlights: [
      "Facebook, Instagram, TikTok: paano gamitin para sa real estate nang tama",
      "Messaging scripts na tumatrabaho: Viber, Messenger, WhatsApp templates",
      "Content na gumagawa ng authority: property reels, carousel posts, stories",
      "Digital tools na libre o mura: Canva, CapCut, Meta Business Suite, CRM basics"
    ],
    color: "#1c7d38",
    gradient: "linear-gradient(135deg,#1c7d38 0%,#2a9d4a 100%)",
    pages: "28 pages",
    cta: "Matuto ng digital",
    thumbnail: "/lead-magnet/thumbnails/digital-agent.jpg"
  },
  {
    id: "professional-mindset",
    title: "The Real Estate Professional Mindset",
    subtitle: "Isipin ng pro, kumita ng pro",
    description: "Technique pwedeng kopyahin. Mindset? 'Yan ang nagpapairal. Alamin kung paano mag-isip ng top-producing agents: discipline, resilience, at long-term thinking na nagdudulot ng consistent results.",
    highlights: [
      "Fixed vs. growth mindset sa commission-based income",
      "Paano handle ang rejection nang hindi nawawala ang gana",
      "Daily habits ng consistent earners: prospecting, follow-up, learning",
      "Goal-setting na gumagana: weekly targets, monthly reviews, yearly vision"
    ],
    color: "#ff9132",
    gradient: "linear-gradient(135deg,#ff9132 0%,#ffa74d 100%)",
    pages: "20 pages",
    cta: "Gawin mindset mo",
    thumbnail: "/lead-magnet/thumbnails/professional-mindset.jpg"
  },
  {
    id: "opportunity",
    title: "The Real Estate Opportunity",
    subtitle: "Bakit ngayon ang tamang oras",
    description: "Hindi lang tungkol sa pagbebenta ng bahay. Ito tungkol sa pag-unawa sa market, timing, at pagkakataon na nakaharap mo. Data-driven perspective kung bakit worth it pa rin ang real estate ngayon.",
    highlights: [
      "Market outlook 2024-2025: CALABARZON, NCR, at growth corridors",
      "OFW remittance at end-user demand: tumutuloy bang bumili?",
      "Pagiging agent vs. ibang side hustle: realistic income comparison",
      "InnerSPARC advantage: accredited projects, team support, proven system"
    ],
    color: "#7c3aed",
    gradient: "linear-gradient(135deg,#7c3aed 0%,#a855f7 100%)",
    pages: "18 pages",
    cta: "Tignan ang data",
    thumbnail: "/lead-magnet/thumbnails/opportunity.jpg"
  },
];

interface PDFPreviewSectionProps {
  onOpenForm: () => void;
}

export function PDFPreviewSection({ onOpenForm }: PDFPreviewSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  // Scroll snap handles the "cards per view" automatically
  // We just need to sync dots with visible cards

  const goTo = useCallback((index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, pdfPreviews.length - 1)));
    trackRef.current?.scrollTo({
      left: index * (320 + 24), // CARD_WIDTH + GAP
      behavior: "smooth"
    });
  }, []);

  const goPrev = useCallback(() => {
    goTo(currentIndex - 1);
  }, [currentIndex, goTo]);

  const goNext = useCallback(() => {
    goTo(currentIndex + 1);
  }, [currentIndex, goTo]);

  // Sync dots with scroll position using IntersectionObserver
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = pdfPreviews.findIndex((p) => p.id === entry.target.id);
            if (index !== -1) setCurrentIndex(index);
          }
        });
      },
      {
        root: track,
        threshold: 0.5,
        rootMargin: "0px"
      }
    );

    // Observe all cards
    const cards = track.querySelectorAll(".pdf-preview-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Touch/Drag Support
  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    isDraggingRef.current = true;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    startXRef.current = clientX;
    scrollLeftRef.current = trackRef.current?.scrollLeft ?? 0;
    trackRef.current?.classList.add("dragging");
    e.preventDefault();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const walk = (clientX - startXRef.current) * 1.5; // Scroll faster
    trackRef.current.scrollLeft = scrollLeftRef.current - walk;
  }, []);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
    trackRef.current?.classList.remove("dragging");
  }, []);

  // Keyboard Navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  }, [goPrev, goNext]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < pdfPreviews.length - 1;

  return (
    <section className="section pdf-preview-section" aria-labelledby="pdf-preview-title">
      <div className="container">
        <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">
            <i /> ANONG LAMAN NG FREE BLUEPRINT?
          </span>
          <h2 id="pdf-preview-title">
            Hindi lang isang PDF.<br />
            <em>Apat na guide</em> para handa ka sa lahat ng angle.
          </h2>
          <p className="section-lead">
            Pagka-download mo, makakakuha ka ng <strong>4 focused guides</strong> sa isang zip.
            Bawat isa ay may klarong purpose: <em>alam, gawain, isipin, at pagdesisyunan.</em>
          </p>
        </motion.div>

        <div className="pdf-carousel" onKeyDown={handleKeyDown} role="region" aria-roledescription="carousel" aria-label="PDF guides">
          {/* Navigation Buttons - Inside Container */}
          <div className="pdf-carousel-nav">
            <button
              className="pdf-carousel-btn"
              onClick={goPrev}
              disabled={!canGoPrev}
              aria-label="Previous guide"
              aria-disabled={!canGoPrev}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Carousel Track - Scroll Snap Based */}
            <div
              ref={trackRef}
              className="pdf-carousel-track"
              role="list"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleMouseDown}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseUp}
              style={{ touchAction: "pan-x" }}
            >
              {pdfPreviews.map((pdf, index) => (
                <motion.article
                  key={pdf.id}
                  id={pdf.id}
                  className="pdf-preview-card"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  style={{ "--pdf-color": pdf.color } as React.CSSProperties}
                  role="listitem"
                >
                  <div className="pdf-card-cover" style={{ background: pdf.gradient }}>
                    <Image
                      src={pdf.thumbnail}
                      alt={`${pdf.title} - First page preview`}
                      width={320}
                      height={228}
                      className="pdf-thumbnail"
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
                    />
                    <div className="pdf-cover-overlay">
                      <span className="pdf-page-count">{pdf.pages}</span>
                    </div>
                    <div className="pdf-card-glow" />
                  </div>
                  <div className="pdf-card-body">
                    <h3 className="pdf-card-title">{pdf.title}</h3>
                    <p className="pdf-card-subtitle">{pdf.subtitle}</p>
                    <CTA
                      onClick={onOpenForm}
                      className="pdf-card-cta"
                      style={{ background: pdf.gradient, borderColor: pdf.color } as React.CSSProperties}
                    >
                      {pdf.cta}
                    </CTA>
                  </div>
                </motion.article>
              ))}
            </div>

            <button
              className="pdf-carousel-btn"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label="Next guide"
              aria-disabled={!canGoNext}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="pdf-carousel-dots" role="tablist" aria-label="Guide navigation">
            {pdfPreviews.map((_, index) => (
              <button
                key={index}
                className={`pdf-carousel-dot ${index === currentIndex ? "active" : ""}`}
                onClick={() => goTo(index)}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Go to ${pdfPreviews[index].title}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="pdf-preview-cta"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="pdf-cta-note">
            <strong>Isa lang ang download.</strong> Tatlong minute ang pagbasa bawat isa.
            <br />
            Ang ibabalik? Klarong direction kung tutuloy ka o hindi.
          </p>
          <CTA onClick={onOpenForm} className="pdf-main-cta">
            I-download ang 4 Guides Ngayon
          </CTA>
          <p className="pdf-cta-disclaimer">
            Libre ang guides • Hindi pangako ng kita • Nag-iiba ang resulta
          </p>
        </motion.div>
      </div>
    </section>
  );
}