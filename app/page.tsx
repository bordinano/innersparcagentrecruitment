"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";

// ─── EDIT THESE CAMPAIGN SETTINGS BEFORE LAUNCH ──────────────────────────────
// Leads are posted to /api/lead (app/api/lead/route.ts), which forwards them to
// the LEAD_WEBHOOK_URL environment variable on the server. Nothing secret ships to the browser.
const LEAD_ENDPOINT = "/api/lead";
const BLUEPRINT_URL = "/zero-to-first-sale-blueprint.html";
const PRIVACY_URL = "/privacy"; // Create this page (Data Privacy Act notice) before launch.
// Add the team's WhatsApp number after wa.me/ (digits only, e.g. 639XXXXXXXXX).
const TEAM_MESSAGE_URL = "https://wa.me/?text=Hi%20InnerSPARC%2C%20nakuha%20ko%20ang%20Free%20Blueprint%20at%20gusto%20kong%20mag-reserve%20ng%20CEO%20Orientation.";
// Keep false until the quotes below are replaced with real, approved agent testimonials.
const SHOW_TESTIMONIALS = false;

const painGroups = [
  { title: "Baguhan ka pa lang?", sub: "Normal lang kung marami ka pang tanong.", points: [
    { highlight: "Kailangan ba ng malaking puhunan?", rest: "Hindi ko alam kung magkano ang kailangan." },
    { highlight: "Saan ako hahanap ng buyer?", rest: "Wala pa akong network." },
    { highlight: "Paano ang requirements at financing?", rest: "Nakakalito ang dami ng proseso." },
    { highlight: "Ayokong mangulit ng kakilala.", rest: "Paano ba mag-follow up nang maayos?" },
  ] },
  { title: "May experience ka na?", sub: "Baka mas kailangan mo ng maayos na support.", points: [
    { highlight: "Kailan mare-release ang commission?", rest: "Mahirap magplano kung kulang ang updates." },
    { highlight: "Sino ang matatanungan sa buyer process?", rest: "Minsan kulang ang gabay sa bawat hakbang." },
    { highlight: "May gamit bang materials para sa online selling?", rest: "Luma o kulang ang available na tools." },
    { highlight: "May team bang tutulong umusad?", rest: "Nakakapagod kapag puro competition ang ramdam." },
  ] },
];
const takeaways = [
  { title: "Paano kinukuwenta ang commission", text: "Alamin kung paano gumagana ang commission at bakit nag-iiba ang rates at release dates depende sa project at transaction." },
  { title: "Paghahanap ng buyer online", text: "Mga praktikal na paraan para magsimula ng online conversations at mag-follow up nang maayos—walang pangakong madali o instant ang benta." },
  { title: "Plano para sa unang 30 araw", text: "Mga unang hakbang mula orientation hanggang sa pakikipag-usap sa potential buyer." },
];
// Sample testimonial copy. Palitan ng totoong, approved agent stories bago i-set ang SHOW_TESTIMONIALS = true.
const testimonials = [
  { quote: "Baguhan ako, pero may nagturo sa akin paano i-explain ang requirements at mag-follow up sa clients. Mas malinaw ang next step ko.", name: "[Pangalan ng Agent]", role: "New Agent · sample, palitan ng totoong quote" },
  { quote: "Mas confident ako kapag may mapagtatanungan at maayos na project materials. Hindi ko kailangang buuin lahat mag-isa.", name: "[Pangalan ng Agent]", role: "Property Specialist · sample, palitan ng totoong quote" },
  { quote: "Helpful ang coaching at tripping support. Mas nakakapag-focus ako sa pag-intindi sa needs ng buyer.", name: "[Pangalan ng Agent]", role: "Sales Agent · sample, palitan ng totoong quote" },
];
const pillars = [
  { title: "May sistemang mapag-aaralan", icon: "↗", awards: ["Top 1 Realty Broker · F&E De Castro Corp. · 2022 & 2023", "Top 1 Marketing Group · 650 Homes · 2023–2024", "Top 3 Realty · MCR Realty Ventures · 2024–2025"], benefit: "Makikita mo kung paano nagtatrabaho ang team at makapagtatanong ka tungkol sa proseso." },
  { title: "Online selling na akma sa ngayon", icon: "◎", awards: ["Social Media Star Award · MCR Realty Ventures OPC · 2024"], benefit: "May pagkakataong matutunan ang paggamit ng social media sa paghahanap at pag-asikaso ng leads." },
  { title: "May gabay sa buyer process", icon: "✳", awards: ["Leadership Award · 650 Homes · 2024", "Best Customer Retention Award · 650 Homes · 2024", "Customer Service Excellence Award · 650 Homes · 2024"], benefit: "May team leaders na puwedeng lapitan habang inaalam mo ang proseso ng pag-asikaso sa buyer." },
];
const awardsByYear: Record<string, string[]> = {
  "2021": ["Top 2 Realty Broker — Praise Realty"],
  "2022": ["Top 1 Realty Broker — F&E De Castro Corporation"],
  "2023": ["Top 1 Realty Broker — F&E De Castro Corporation", "Top 1 Marketing Group, 1st Quarter — 650 Homes", "Top 2 Marketing Group — 650 Homes"],
  "2024": ["Top 1 Marketing Group, 1st Term — 650 Homes", "Top 1 Marketing Group, June 2024 — 650 Homes", "Top 3 Marketing Group, 2nd Term — 650 Homes", "Best Customer Retention Award — 650 Homes", "Customer Service Excellence Award — 650 Homes", "Leadership Award — 650 Homes", "Top 3 Marketing Group, 3rd Term — 650 Homes", "Top 1 Marketing Group — 650 Homes", "Social Media Star Award — MCR Realty Ventures OPC", "Top 3 Realty, 2nd Quarter — MCR Realty Ventures OPC", "Top 3 Realty, 3rd Quarter — MCR Realty Ventures OPC", "Top 2 Broker, July 2023–June 2024 — F&E De Castro Corporation"],
  "2025": ["Top 3 Realty, 1st and 2nd Quarter — MCR Realty Ventures OPC", "Top 3 Realty, Midyear 2025 — MCR Realty Ventures OPC"],
};
const supportItems = ["Mentor at team leaders na puwedeng tanungin", "Online selling materials at digital tools", "Tulong sa pag-ayos ng site visit", "Accredited projects sa Cavite, Laguna, Batangas, Rizal, Metro Manila, at Pampanga", "Updates tungkol sa commission process"];
const faqs = [
  { q: "Libre ba talaga ang Blueprint?", a: "Oo, libre ang guide. Magkaiba ang terms para sa training at accreditation, kaya itanong muna sa team kung ano ang kasama bago ka magdesisyon." },
  { q: "Kailangan ko na ba ng PRC license?", a: "Hindi para makuha o mabasa ang Blueprint. May licensing at registration requirements para sa aktuwal na real estate sales work sa ilalim ng RESA (RA 9646). I-confirm sa team ang kasalukuyang requirements bago magsimula." },
  { q: "Pwede ba ito kahit may full-time job ako?", a: "Puwede mong alamin muna ang setup at schedule. Sabihin sa team kung kailan ka available para malinaw kung kasya sa oras mo ang orientation at activities." },
  { q: "Wala akong sales experience. Okay lang ba?", a: "Oo. Magsimula sa basics at magtanong kapag may hindi malinaw. Kailangan pa ring mag-aral, mag-follow up, at maglaan ng oras—walang garantisadong benta." },
  { q: "Ano ang gagawin ko pagkatapos makuha ang guide?", a: "Basahin mo muna. Kung gusto mong malaman pa ang tungkol sa team, puwede kang magtanong o magpa-schedule sa orientation. Ikaw ang magdedesisyon kung tutuloy ka." },
];
const reveal: Variants = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .5, ease: [0.22, 1, 0.36, 1] } } };

function CTA({ children = "Kunin ang Free Blueprint", className = "", onClick }: { children?: React.ReactNode; className?: string; onClick: () => void }) {
  return <motion.button type="button" onClick={onClick} className={`cta ${className}`} whileHover={{ scale: 1.02 }} whileTap={{ scale: .98 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>{children}<span aria-hidden="true">→</span></motion.button>;
}
function Logo({ footer = false }: { footer?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <a className={`brand-lockup ${footer ? "footer-brand" : ""}`} href="#top" aria-label="InnerSPARC Realty Corporation home">{failed ? <span className="brand-fallback" aria-hidden="true">IS</span> : <Image src="/images/innersparc-logo.png" alt="InnerSPARC Realty Corporation torch-flame logo" width={130} height={100} onError={() => setFailed(true)} />}<span className="brand-name">InnerSPARC<small>REALTY CORPORATION</small></span></a>;
}
function CEOPhoto() {
  const [failed, setFailed] = useState(false);
  return <div className="ceo-frame">{failed ? <div className="ceo-fallback"><span>SG</span><small>GABRIEL VILLAMOR LIBACAO JR. · CEO</small></div> : <Image src="/CEO.png" alt="Gabriel Villamor Libacao Jr., CEO of InnerSPARC Realty Corporation" fill sizes="(max-width:700px) 90vw, 500px" className="ceo-photo" onError={() => setFailed(true)} />}<span className="photo-caption">FOUNDER · MENTOR · #IGNITETHEFLAME</span></div>;
}

export default function Home() {
  const [formOpen, setFormOpen] = useState(false);
  const [openAwards, setOpenAwards] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [successName, setSuccessName] = useState("");
  const [error, setError] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  function openLeadForm() {
    lastFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSuccessName(""); setError(""); setFormOpen(true);
  }
  function closeLeadForm() { if (!loading) setFormOpen(false); }

  useEffect(() => {
    if (!formOpen) return;
    const trigger = lastFocused.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) { setFormOpen(false); return; }
      if (event.key !== "Tab" || !modalRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusables = Array.from(modalRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"])'));
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [formOpen, loading]);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setLoading(true); setError("");
    try {
      const response = await fetch(LEAD_ENDPOINT, { method: "POST", body: data });
      if (!response.ok) throw new Error("Lead request failed");
      setSuccessName(String(data.get("firstName") || "kaibigan"));
      form.reset();
    } catch { setError("Hindi naipadala ang details mo. Pakisubukan ulit sa ilang sandali."); }
    finally { setLoading(false); }
  }

  return <>
    <a className="skip-link" href="#main-content">Lumaktaw sa pangunahing content</a>
    {/* 1. NAV — real logo is copied to /public/images; UI includes a text fallback if it fails. */}
    <header className="navbar"><div className="container nav-inner"><Logo /><nav aria-label="Pangunahing aksyon"><CTA onClick={openLeadForm} className="nav-cta">Kunin ang Free Blueprint</CTA></nav></div></header>
    <motion.button type="button" className="sticky-mobile-cta" onClick={openLeadForm} whileTap={{ scale: .98 }}>Kunin ang Free Blueprint <span>→</span></motion.button>
    <main id="main-content">

      {/* 2. HERO — typographic hook and single Blueprint action. */}
      <section className="hero" id="top" aria-labelledby="hero-title"><div className="container hero-grid"><motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
      
        <h1 id="hero-title">May trabaho ka na? Hindi mo kailangang mag-resign para alamin kung bagay sa’yo ang real estate.</h1>
        <p className="hero-lead">Kung interesado ka sa real estate pero hindi ka pa handang bitawan ang trabaho mo, magsimula ka sa pag-alam kung paano ito gumagana. Sa libreng guide, makikita mo ang mga unang hakbang sa pakikipag-usap sa buyer, pag-follow up, at pag-intindi sa proseso.</p>
    
        <CTA onClick={openLeadForm} className="hero-cta">Kunin ang Free Blueprint</CTA><p className="hero-micro">Libre ang guide <b>•</b> Lalabas ang download link pagkatapos mong magsumite</p>
      </motion.div></div><div className="container hero-trust"><span>LIBRENG STARTER GUIDE</span><i /><span>MGA UNANG HAKBANG</span><i /><span>MAY TEAM NA MATATANUNGAN</span></div></section>

      

      {/* 4. GABRIEL VILLAMOR LIBACAO JR. OPEN LETTER — replace or refine the first-person story and portrait. */}
      <section className="section founder-section" aria-labelledby="letter-title"><div className="container founder-grid"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><CEOPhoto /></motion.div><motion.div className="founder-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow"><i /> MENSAHE NI GABRIEL VILLAMOR LIBACAO JR.</span><h2 id="letter-title">Hindi mo kailangang <em>magaling magsalita</em> para magsimula.</h2><p>Kung may trabaho ka na, puwede mo munang alamin kung paano magsimula sa real estate bago magdesisyon.</p><p>Sa InnerSPARC, may <strong>gabay sa mga unang hakbang, practical tools, at team na puwede mong tanungin</strong> habang natututo ka.</p><p>Kunin ang free guide at basahin sa oras na gusto mo.</p><div className="signature">Para sa iyo,</div><b className="ceo-name">Gabriel Villamor Libacao Jr.</b><span className="ceo-title">CEO, InnerSPARC Realty Corporation</span></motion.div></div></section>

      {/* 5. PAIN POINTS — separate cards for beginners and experienced agents. */}
      <section className="section pain-section" aria-labelledby="pain-title"><div className="container"><div className="section-heading center"><span className="eyebrow"><i /> IBA-IBA ANG PINAGMUMULAN NG MGA TANONG</span><h2 id="pain-title">May ganito ka bang <em>iniisip?</em></h2></div><div className="pain-grid">{painGroups.map((group, i) => <motion.article key={group.title} className={`pain-card pain-card-${i}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .1 }}><span className="pain-icon">{i === 0 ? "✳" : "↗"}</span><h3>{group.title}</h3><p>{group.sub}</p><ul>{group.points.map(point => <li key={point.highlight}><i>×</i><span><strong>{point.highlight}</strong> {point.rest}</span></li>)}</ul></motion.article>)}</div></div></section>

      {/* 6. COST OF INACTION — empathetic urgency, with no guaranteed-results claim. */}
      <section className="agitation-section" aria-labelledby="agitation-title"><div className="container agitation-grid"><div><span className="eyebrow eyebrow-light"><i /> ISIPIN MO LANG SANDALI</span><h2 id="agitation-title">Kung walang magbabago, ano kaya ang itsura ng trabaho mo <em>pagkalipas ng anim na buwan?</em></h2></div><div className="agitation-copy"><article className="agitation-point"><b className="agitation-label">KUNG EXPERIENCED AGENT KA</b><p>Alam mo kung gaano kahirap mag-asikaso ng buyer kapag <strong>kulang ang updates o tulong ng team.</strong></p></article><article className="agitation-point"><b className="agitation-label">KUNG NAGSISIMULA KA PA LANG</b><p>Baka ilang buwan ka nang nag-iisip kung saan magsisimula—kahit puwede mo munang <strong>alamin ang basics.</strong></p></article><p className="transition-line"><strong>Hindi mo kailangang magdesisyon ngayon.</strong><span>Alamin mo muna kung paano gumagana ang trabaho.</span></p></div></div></section>

      {/* 7. BRIDGE — roadmap, market-fit projects, and modern tools plus effort. */}
      <section className="section bridge-section" aria-labelledby="bridge-title"><div className="container"><div className="bridge-grid"><div><span className="eyebrow"><i /> PUWEDE KANG MATUTO, PAUNTI-UNTI</span><h2 id="bridge-title">Hindi mo kailangang alam na agad ang <em>lahat.</em></h2></div><p>Magsimula sa basic: paano kausapin ang buyer, mag-follow up, intindihin ang financing options, at mag-ayos ng site visit. Dahan-dahan lang—may guide para malaman mo ang susunod na hakbang.</p></div><div className="bridge-steps"><div><span>01</span><b>Roadmap</b><small>Unawain ang proseso, isang hakbang bawat pagkakataon.</small></div><div><span>02</span><b>Mentorship</b><small>Magtanong kapag may hindi malinaw.</small></div><div><span>03</span><b>Digital tools</b><small>Gamitin ang tools para mas maayos ang follow-up.</small></div></div></div></section>

      {/* 8. FREE BLUEPRINT OFFER — edit this promise to match the actual guide. */}
      <section className="section offer-section" aria-labelledby="offer-title"><div className="container offer-grid"><motion.div className="blueprint-mockup" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><div className="mockup-top"><span>GABAY NG INNERSPARC</span><span className="mockup-mark">✳</span></div><div className="mockup-cover"><span className="mockup-label">FREE STARTER GUIDE</span><h3>The Zero-to-<br /><em>First-Sale</em><br />Real Estate<br />Blueprint</h3><p>#iaminnersparc · #ignitetheflame</p></div><div className="mockup-bottom">Gabay para maintindihan ang mga unang hakbang sa real estate.</div></motion.div><div className="offer-copy"><span className="eyebrow"><i /> KUNG GUSTO MONG MATUTO, DITO KA MAGSIMULA</span><h2 id="offer-title">Hindi mo kailangang manghula.<br /><em>Nandito ang unang guide.</em></h2><p className="section-lead">I-download ang guide at basahin sa oras na bagay sa iyo. Walang obligasyong sumali sa team.</p><div className="blueprint-takeaways">{takeaways.map((item, i) => <motion.div className="takeaway" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}><span>✓</span><div><b>{item.title}</b><p>{item.text}</p></div></motion.div>)}</div><CTA onClick={openLeadForm} className="offer-cta">Kunin ang Free Blueprint</CTA><small className="disclaimer">Guide ito para matuto, hindi pangako ng kita. Nag-iiba ang commission at resulta ayon sa project, transaction, at individual performance.</small></div></div></section>

      {/* 9. AWARDS + SOCIAL PROOF — award details are shown as supplied; confirm records before publication. */}
      <section className="section awards-section" aria-labelledby="awards-title"><div className="container"><div className="section-heading center"><span className="cinzel-heading">EXCELLENCE RECOGNIZED</span><h2 id="awards-title">Mga pagkilalang pinagtrabahuhan ng team <em>sa real estate.</em></h2><p className="section-lead">Ilan ito sa mga award na natanggap ng InnerSPARC mula 2021 hanggang 2025. Tingnan kung paano kinilala ang team at alamin ang detalye sa orientation.</p></div><div className="pillar-grid">{pillars.map((pillar, i) => <motion.article className="pillar-card" key={pillar.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .1 }}><span className="pillar-icon">{pillar.icon}</span><h3>{pillar.title}</h3><ul>{pillar.awards.map(award => { const [awardTitle, ...awardDetails] = award.split(/ [—·] /); return <li key={award}><span className="award-mark" aria-hidden="true">✦</span><span className="award-copy"><strong>{awardTitle}</strong>{awardDetails.length > 0 && <small>{awardDetails.join(" · ")}</small>}</span></li>; })}</ul><p>{pillar.benefit}</p></motion.article>)}</div><div className="awards-drawer"><button className="drawer-trigger" type="button" aria-expanded={openAwards} onClick={() => setOpenAwards(!openAwards)}><span>{openAwards ? "Isara" : "Tingnan ang Kumpletong Listahan ng 19 Awards (2021–2025)"}</span><b>{openAwards ? "−" : "+"}</b></button><AnimatePresence initial={false}>{openAwards && <motion.div className="awards-list" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28 }} style={{ overflow: "hidden" }}>{Object.entries(awardsByYear).map(([year, items]) => <div className="award-year" key={year}><h3>{year}</h3><ul>{items.map(item => <li key={item}><span>✦</span>{item}</li>)}</ul></div>)}</motion.div>}</AnimatePresence></div><p className="award-disclaimer">Mga award at petsang ibinigay ng InnerSPARC. Maaari mong hingin sa team ang detalye ng bawat pagkilala.</p>
        {SHOW_TESTIMONIALS && <>
          <div className="testimonials"><div className="testimonial-head"><span className="eyebrow"><i /> KUWENTO NG MGA AGENT</span><h3>Real experiences,<br /><em>in their own words.</em></h3><div className="testimonial-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setQuoteIndex((quoteIndex + testimonials.length - 1) % testimonials.length)}>←</button><button type="button" aria-label="Next testimonial" onClick={() => setQuoteIndex((quoteIndex + 1) % testimonials.length)}>→</button></div></div><div className="testimonial-card"><AnimatePresence mode="wait"><motion.div key={quoteIndex} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .25 }}><span className="quote-mark">“</span><blockquote>{testimonials[quoteIndex].quote}</blockquote><b>{testimonials[quoteIndex].name}</b><small>{testimonials[quoteIndex].role}</small></motion.div></AnimatePresence><div className="quote-dots">{testimonials.map((_, i) => <button type="button" key={i} className={quoteIndex === i ? "active" : ""} aria-label={`Ipakita ang testimonial ${i + 1}`} onClick={() => setQuoteIndex(i)} />)}</div></div></div><p className="proof-note">Palitan ang sample quotes ng totoong, approved agent testimonials at actual site-tripping/team photos bago mag-publish.</p>
        </>}
      </div></section>

      {/* 10. MID-PAGE CTA — every primary CTA opens the same Blueprint lead-capture modal. */}
      <section className="mid-cta" aria-label="Kunin ang Free Blueprint"><div className="container mid-cta-inner"><div><span className="eyebrow"><i /> GUSTO MO BANG MAKITA ANG GUIDE?</span><h2>Baka makatulong ang guide na ito sa <em>unang hakbang mo.</em></h2></div><CTA onClick={openLeadForm} className="mid-cta-button">Kunin ang Free Blueprint</CTA></div></section>

      {/* 11. SUPPORT OFFER — confirm the current support and project terms before launch. */}
      <section className="section support-section" aria-labelledby="support-title"><div className="container support-layout"><div className="support-intro"><span className="eyebrow"><i /> KUNG TUTULOY KA, MAY TEAM KANG MATATANUNGAN</span><h2 id="support-title">Hindi mo kailangang <em>mag-isa sa proseso.</em></h2><p>Tanungin ang team kung ano ang aktuwal na available, paano ito gumagana, at kung kasya sa oras at goals mo.</p></div><div className="support-grid">{supportItems.map((item, i) => <motion.div className="support-item" key={item} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .06 }}><span>✓</span><b>{item}</b></motion.div>)}</div></div></section>

      {/* 12. FAQ — the answers accordion animates with Framer Motion. */}
      <section className="section faq-section" aria-labelledby="faq-title"><div className="container faq-layout"><div><span className="eyebrow"><i /> MAY GUSTO KA PANG LINAWIN?</span><h2 id="faq-title">Okay lang.<br /><em>Linawin natin.</em></h2><p>Narito ang ilang karaniwang tanong bago ka magsimula.</p></div><div className="faq-list">{faqs.map((item, i) => <div className="faq-item" key={item.q}><button type="button" className="faq-question" aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{item.q}</span><b>{openFaq === i ? "−" : "+"}</b></button><AnimatePresence initial={false}>{openFaq === i && <motion.div id={`faq-answer-${i}`} className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .24 }} style={{ overflow: "hidden" }}><p>{item.a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>

      {/* 13. FINAL CTA — opens the lead-capture modal. */}
      <section className="closing-section" aria-labelledby="closing-title"><div className="container closing-layout"><div className="closing-copy"><span className="eyebrow eyebrow-light"><i /> LIBRE LANG MAGSIMULA</span><h2 id="closing-title">Basahin mo muna.<br /><em>Ikaw ang magdesisyon.</em></h2><p>Pagkatapos mong mag-submit, makukuha mo ang guide. Basahin mo muna; kung may gusto kang itanong tungkol sa team, nandito lang kami. Walang obligasyong sumali.</p><div className="closing-bullets"><span>Mga hakbang, malinaw isa-isa</span><span>Puwede kahit nagsisimula ka pa lang</span><span>Libre ang guide</span></div><CTA onClick={openLeadForm} className="closing-cta-button">Kunin ang Free Blueprint</CTA></div></div></section>
    </main>
    <AnimatePresence>
      {formOpen && <motion.div className="lead-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeLeadForm(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div ref={modalRef} className="lead-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ duration: .2 }}>
          <button className="modal-close" type="button" aria-label="Isara ang form" onClick={closeLeadForm}>×</button>
          {successName ? <div className="success-state"><span className="success-icon">✓</span><span className="eyebrow">SALAMAT, {successName.toUpperCase()}!</span><h3 id="modal-title">Nandito na ang guide mo.</h3><p>I-download ang guide. Kung may tanong ka tungkol sa orientation, puwede ka ring mag-message sa team.</p><a className="download-button" href={BLUEPRINT_URL} download>Download ang Free Blueprint <span>↓</span></a><a className="message-button" href={TEAM_MESSAGE_URL} target="_blank" rel="noreferrer">Message InnerSPARC / CEO Orientation <span>↗</span></a></div> : <><span className="eyebrow"><i /> LIBRE LANG MAGSIMULA</span><h2 id="modal-title">Kunin ang Free Blueprint</h2><p className="modal-intro">Ilagay ang contact details mo. Pagkatapos, lalabas ang download link.</p><form onSubmit={submitLead} className="lead-form modal-form">
            <label htmlFor="firstName">First Name</label><input id="firstName" name="firstName" autoComplete="given-name" placeholder="Hal. Maria" required minLength={2} autoFocus />
            <label htmlFor="lastName">Last Name</label><input id="lastName" name="lastName" autoComplete="family-name" placeholder="Hal. Santos" required minLength={2} />
            <label htmlFor="email">Email Address</label><input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="ikaw@example.com" required />
            <label htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="09XXXXXXXXX o +639XXXXXXXXX" pattern="(09[0-9]{9}|\+639[0-9]{9})" title="Gamitin ang 09XXXXXXXXX o +639XXXXXXXXX." required /><small className="phone-hint">Gumamit ng valid na Philippine mobile number: 09XXXXXXXXX o +639XXXXXXXXX.</small>
            {/* Honeypot: hidden from people; bots tend to fill it. */}
            
            <label className="consent-row" htmlFor="consent"><input id="consent" name="consent" type="checkbox" value="yes" required /><span>Pinapayagan kong gamitin ng InnerSPARC ang contact details ko para ipadala ang guide at mag-follow up tungkol sa orientation. Tingnan ang <a href={PRIVACY_URL} target="_blank" rel="noreferrer">Privacy Notice</a>.</span></label>
            <button type="submit" className="cta submit-cta" disabled={loading}>{loading ? "Sandali lang…" : "Kunin ang Free Blueprint →"}</button>{error && <p className="form-error" role="alert">{error}</p>}
          </form></>}
        </motion.div>
      </motion.div>}
    </AnimatePresence>
    <footer className="site-footer"><div className="container footer-inner"><small>© {new Date().getFullYear()} InnerSPARC Realty Corporation · All rights reserved. · <a href={PRIVACY_URL}>Privacy Notice</a></small></div></footer>
  </>;
}