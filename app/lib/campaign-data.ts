// Campaign settings — edit these before launch
export const LEAD_ENDPOINT = "/api/lead";
export const BLUEPRINT_URL = "/lead-magnet/InnerSparc%20Real%20Estate%20Agent%20101.pdf";
export const PRIVACY_URL = "/privacy"; // Create this page (Data Privacy Act notice) before launch.
export const TEAM_MESSAGE_URL =
  "https://wa.me/?text=Hi%20InnerSPARC%2C%20nakuha%20ko%20ang%20Free%20Blueprint%20at%20gusto%20kong%20mag-reserve%20ng%20CEO%20Orientation.";
export const SHOW_TESTIMONIALS = false;

export const mythBusters = [
  {
    icon: "💰",
    myth: "Mahal mag-start, kailangan malaking capital",
    reality: "₱0 capital needed. Tools, training, materials — libre lahat. Capital mo = effort mo lang."
  },
  {
    icon: "🤝",
    myth: "Wala akong network, saan hahanap ng buyer?",
    reality: "Gamitin ang network namin. 47+ projects, shared leads, team referrals. Hindi ka mag-iisa."
  },
  {
    icon: "📋",
    myth: "Nakakalito ang requirements, financing, contracts",
    reality: "Step-by-step roadmap provided. Mentor naka-standby para sa questions. Hindi ka pababayaan."
  },
  {
    icon: "😰",
    myth: "Ayokong mangulit, takot ako ma-reject",
    reality: "Scripts na tested na — natural, hindi pushy. Follow-up system ginawa para hindi awkward."
  },
  {
    icon: "⏰",
    myth: "Wala akong time, may full-time work ako",
    reality: "60% ng agents namin nagsimula employed. Orientation Saturday, tools 24/7. You set the pace."
  },
  {
    icon: "📈",
    myth: "Agent na ako pero stuck, walang growth",
    reality: "Digital tools, better commission splits, leadership track. Level up, hindi lang stay."
  },
];

export const takeaways = [
  {
    title: "Paano kinukuwenta ang commission",
    text: "Alamin kung paano gumagana ang commission at bakit nag-iiba ang rates at release dates depende sa project at transaction.",
  },
  {
    title: "Paghahanap ng buyer online",
    text: "Mga praktikal na paraan para magsimula ng online conversations at mag-follow up nang maayos—walang pangakong madali o instant ang benta.",
  },
  {
    title: "Plano para sa unang 30 araw",
    text: "Mga unang hakbang mula orientation hanggang sa pakikipag-usap sa potential buyer.",
  },
];

// Sample testimonial copy. Palitan ng totoong, approved agent stories bago i-set ang SHOW_TESTIMONIALS = true.
export const testimonials = [
  {
    quote: "Baguhan ako, pero may nagturo sa akin paano i-explain ang requirements at mag-follow up sa clients. Mas malinaw ang next step ko.",
    name: "[Pangalan ng Agent]",
    role: "New Agent · sample, palitan ng totoong quote",
  },
  {
    quote: "Mas confident ako kapag may mapagtatanungan at maayos na project materials. Hindi ko kailangang buuin lahat mag-isa.",
    name: "[Pangalan ng Agent]",
    role: "Property Specialist · sample, palitan ng totoong quote",
  },
  {
    quote: "Helpful ang coaching at tripping support. Mas nakakapag-focus ako sa pag-intindi sa needs ng buyer.",
    name: "[Pangalan ng Agent]",
    role: "Sales Agent · sample, palitan ng totoong quote",
  },
];

export const pillars = [
  {
    title: "May sistemang mapag-aaralan",
    icon: "↗",
    awards: [
      "Top 1 Realty Broker · F&E De Castro Corp. · 2022 & 2023",
      "Top 1 Marketing Group · 650 Homes · 2023–2024",
      "Top 3 Realty · MCR Realty Ventures · 2024–2025",
    ],
    benefit: "Makikita mo kung paano nagtatrabaho ang team at makapagtatanong ka tungkol sa proseso.",
  },
  {
    title: "Online selling na akma sa ngayon",
    icon: "◎",
    awards: ["Social Media Star Award · MCR Realty Ventures OPC · 2024"],
    benefit: "May pagkakataong matutunan ang paggamit ng social media sa paghahanap at pag-asikaso ng leads.",
  },
  {
    title: "May gabay sa buyer process",
    icon: "✳",
    awards: [
      "Leadership Award · 650 Homes · 2024",
      "Best Customer Retention Award · 650 Homes · 2024",
      "Customer Service Excellence Award · 650 Homes · 2024",
    ],
    benefit: "May team leaders na puwedeng lapitan habang inaalam mo ang proseso ng pag-asikaso sa buyer.",
  },
];

export const awardsByYear: Record<string, string[]> = {
  "2021": ["Top 2 Realty Broker — Praise Realty"],
  "2022": ["Top 1 Realty Broker — F&E De Castro Corporation"],
  "2023": [
    "Top 1 Realty Broker — F&E De Castro Corporation",
    "Top 1 Marketing Group, 1st Quarter — 650 Homes",
    "Top 2 Marketing Group — 650 Homes",
  ],
  "2024": [
    "Top 1 Marketing Group, 1st Term — 650 Homes",
    "Top 1 Marketing Group, June 2024 — 650 Homes",
    "Top 3 Marketing Group, 2nd Term — 650 Homes",
    "Best Customer Retention Award — 650 Homes",
    "Customer Service Excellence Award — 650 Homes",
    "Leadership Award — 650 Homes",
    "Top 3 Marketing Group, 3rd Term — 650 Homes",
    "Top 1 Marketing Group — 650 Homes",
    "Social Media Star Award — MCR Realty Ventures OPC",
    "Top 3 Realty, 2nd Quarter — MCR Realty Ventures OPC",
    "Top 3 Realty, 3rd Quarter — MCR Realty Ventures OPC",
    "Top 2 Broker, July 2023–June 2024 — F&E De Castro Corporation",
  ],
  "2025": [
    "Top 3 Realty, 1st and 2nd Quarter — MCR Realty Ventures OPC",
    "Top 3 Realty, Midyear 2025 — MCR Realty Ventures OPC",
  ],
};

export const supportItems = [
  "Mentor at team leaders na puwedeng tanungin",
  "Online selling materials at digital tools",
  "Tulong sa pag-ayos ng site visit",
  "Accredited projects sa Cavite, Laguna, Batangas, Rizal, Metro Manila, at Pampanga",
  "Updates tungkol sa commission process",
];

export const faqs = [
  {
    q: "Kailangan ba talaga mag-resign sa work ko?",
    a: "Hindi. 60% ng bagong agents namin nagsimula habang employed. Orientation Saturday, site visits flexible. You control the pace."
  },
  {
    q: "Wala akong pambili ng property para i-demo. Paano?",
    a: "Hindi kailangan bumili. Binibigyan kami ng: virtual tours, floor plan PDFs, video walkthroughs, sample computations. Demo sa phone mo lang."
  },
  {
    q: "Gaano katagal bago makuha first commission?",
    a: "Average 45-75 days from first meeting to release. May 'fast-track' projects na 30 days. Itanong sa orientation kung alin available now."
  },
  {
    q: "Hindi ako magaling magsalita / English. Okay lang?",
    a: "Taglish ang language ng PH real estate. Buyers appreciate straight talk. Scripts in Taglish. Practice sessions weekly with team leaders."
  },
  {
    q: "Anong gagawin kung 3 months wala pa ring buyer?",
    a: "Weekly prospecting workshops. Shared leads from team. Digital marketing templates. Kung effort mo tama, rare na zero leads. May 'Plan B' strategies sa orientation."
  },
  {
    q: "May monthly fee / dues ba?",
    a: "Zero monthly fees. PRC license + accreditation costs standard sa lahat brokers. Orientation libre. Tools libre. Commission split transparent."
  },
];

import type { Variants } from "framer-motion";

export const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};