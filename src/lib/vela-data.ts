export const BASE_PATH = "/dental-demo";

export const MEDIA = {
  heroClinic: `${BASE_PATH}/media/hero-clinic.jpg`,
  servicePreventive: `${BASE_PATH}/media/service-preventive.jpg`,
  serviceWhitening: `${BASE_PATH}/media/service-whitening.jpg`,
  serviceImplants: `${BASE_PATH}/media/service-implants.jpg`,
  clinicLounge: `${BASE_PATH}/media/clinic-lounge.jpg`,
  doctor1: `${BASE_PATH}/media/doctor-1.jpg`,
  doctor2: `${BASE_PATH}/media/doctor-2.jpg`,
  patient1: `${BASE_PATH}/media/patient-1.jpg`,
} as const;

export const BRAND = {
  name: "Vela Dental Studio",
  shortName: "VELA DENTAL",
  tagline: "Dental Care for a Healthier, More Confident Smile.",
  description:
    "Modern preventive, cosmetic, and restorative dentistry in Brookdale & Austin, calm appointments, 3D digital diagnostics, and transparent PPO insurance estimates.",
  city: "Brookdale & Austin, TX",
  address: "4208 Brookdale Blvd, Suite 210, Austin, TX 78756",
  phone: "(512) 555-0143",
  phoneHref: "tel:+15125550143",
  email: "care@veladental-demo.example",
  hours: "Mon–Fri 8 AM–6 PM · Sat 9 AM–2 PM",
  availability: "Accepting New Patients",
  license: "Fictional Concept Studio · TX Demo",
  disclosureShort: "Demo Build",
  rating: "4.9",
  reviewCount: 412,
  highlights: [
    "Friendly team",
    "Modern technology",
    "Care tailored to you",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                               DENTAL SERVICES                            */
/* -------------------------------------------------------------------------- */

export type ServiceCategory = "Preventive" | "Cosmetic" | "Restorative";

export interface DentalService {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: string;
  shortTitle: string;
  duration: string;
  startingPrice: number;
  startingPriceLabel: string;
  description: string;
  keyBenefit: string;
  image: string;
  funnelVisitValue: string;
  guideParagraphs: string[];
  highlights: string[];
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "routine-exam",
    slug: "routine-exam-3d-scan",
    category: "Preventive",
    title: "Routine Exam & 3D Scan",
    shortTitle: "Exam & 3D Scan",
    duration: "50 min",
    startingPrice: 149,
    startingPriceLabel: "From $149 (or $0 w/ PPO)",
    description:
      "Comprehensive checkup, gentle ultrasonic cleaning, low-dose digital X-rays, and a radiation-free 3D wellness scan reviewed chairside in plain English.",
    keyBenefit: "Zero-surprise wellness baseline with live 3D screen walkthrough.",
    image: MEDIA.servicePreventive,
    funnelVisitValue: "routine-exam",
    guideParagraphs: [
      "Every new patient visit begins in a sunlit private suite rather than a rushed bay. Using a wand-sized 3D intraoral scanner, we capture a high-resolution map of your enamel, bite alignment, and gum health in under three minutes, no goopy impression trays required.",
      "After a gentle ultrasonic cleaning calibrated to warm water temperature, your dentist reviews every high-definition image directly on the chairside monitor. We point out what is healthy first, flag anything worth monitoring early, and answer questions without sales pressure.",
      "Before you check out, our coordinator provides a written, itemized plan showing exact PPO insurance coverage and any optional preventive upgrades. Most major dental PPO plans cover routine exams and cleanings at 100%.",
    ],
    highlights: [
      "Radiation-free 3D digital wellness scan",
      "Warm-water ultrasonic gentle cleaning",
      "Written PPO coverage breakdown same day",
      "Oral cancer & TMJ alignment screening",
    ],
  },
  {
    id: "whitening",
    slug: "in-office-whitening",
    category: "Cosmetic",
    title: "In-Office Whitening",
    shortTitle: "Whitening",
    duration: "60 min",
    startingPrice: 495,
    startingPriceLabel: "From $495",
    description:
      "Sensitivity-safe LED whitening formulated with soothing potassium nitrate and hydroxyapatite to lift up to six natural shades in one calm visit.",
    keyBenefit: "Up to 6 shades brighter in a single hour with minimal sensitivity.",
    image: MEDIA.serviceWhitening,
    funnelVisitValue: "whitening",
    guideParagraphs: [
      "Unlike harsh strip kits that irritate gum tissue and yield uneven tones, Vela Dental Studio pairs clinical-grade desensitizing barriers with a balanced whitening gel activated by cool blue-spectrum LED light.",
      "We begin by recording your baseline shade in natural daylight, isolating gums and lips with soft medical-grade protection, and running three gentle 15-minute lifting cycles while you relax with noise-canceling headphones or a streaming show.",
      "You leave with custom nano-hydroxyapatite remineralizing trays for effortless touch-ups before weddings, portraits, or annual cleanings, keeping your enamel luminous without artificial chalkiness.",
    ],
    highlights: [
      "Desensitizing mineral prep before every cycle",
      "Custom shade mapping in natural light",
      "Includes take-home touch-up tray kit",
      "Safe for sensitive teeth & enamel",
    ],
  },
  {
    id: "clear-aligners",
    slug: "clear-aligners",
    category: "Cosmetic",
    title: "Clear Aligners",
    shortTitle: "Clear Aligners",
    duration: "6–14 mo",
    startingPrice: 3800,
    startingPriceLabel: "From $158/mo (0% APR)",
    description:
      "Discreet, custom-printed orthodontic aligners designed from your 3D scan, straightening crowding, spacing, and bite shifts with fewer office visits.",
    keyBenefit: "Preview your projected finished smile before committing to tray one.",
    image: MEDIA.heroClinic,
    funnelVisitValue: "clear-aligners",
    guideParagraphs: [
      "Our clear aligner workflow starts with a five-minute digital simulation showing week-by-week tooth movement and your projected final smile profile. You see how small, controlled adjustments align your bite long before ordering trays.",
      "Trays are precision-trimmed along the natural gumline for nearly invisible daily wear and smooth comfort. Most patients check in every 8 to 10 weeks, or upload quick smartphone progress checks between studio visits.",
      "Many PPO dental plans include lifetime orthodontic benefits that knock $1,000–$2,000 directly off the total fee. Our remaining balance qualifies for 12-month 0% in-house financing.",
    ],
    highlights: [
      "Live 3D before/after simulation at consult",
      "Refinement trays & first retainers included",
      "Up to $1,500–$2,000 PPO ortho credit eligible",
      "Hybrid studio + quick photo check-ins",
    ],
  },
  {
    id: "porcelain-veneers",
    slug: "porcelain-veneers",
    category: "Cosmetic",
    title: "Porcelain Veneers",
    shortTitle: "Veneers",
    duration: "2 visits",
    startingPrice: 1450,
    startingPriceLabel: "From $1,450 / tooth",
    description:
      "Ultra-thin, hand-layered lithium disilicate veneers crafted with master ceramists for lifelike translucency, balanced symmetry, and conservative prep.",
    keyBenefit: "Natural light-reflecting ceramic designed to look effortlessly yours.",
    image: MEDIA.serviceWhitening,
    funnelVisitValue: "veneers",
    guideParagraphs: [
      "Great veneers never announce themselves. We design tooth proportions around your lip frame, facial midline, and natural enamel texture so friends simply notice you look refreshed and confident.",
      "During your preview appointment, we test-drive a removable mock-up directly over your teeth, letting you photograph, speak, and live with the shape before any conservative enamel preparation takes place.",
      "Working directly with a boutique Austin master ceramist, every porcelain shell is individually tinted and micro-textured for stain resistance and decades of durable wear.",
    ],
    highlights: [
      "In-mouth trial mock-up before finalizing",
      "Conservative, enamel-preserving preparation",
      "Hand-layered by Austin master ceramists",
      "Stain-resistant 15+ year longevity profile",
    ],
  },
  {
    id: "dental-implants",
    slug: "dental-implants",
    category: "Restorative",
    title: "Dental Implants",
    shortTitle: "Implants",
    duration: "Guided 3D",
    startingPrice: 3400,
    startingPriceLabel: "From $3,400 complete",
    description:
      "3D CBCT-guided titanium or zirconia tooth replacement topped with a custom-milled ceramic crown, restoring natural bite force and jawbone health.",
    keyBenefit: "Digitally guided placement engineered for faster, gentler recovery.",
    image: MEDIA.serviceImplants,
    funnelVisitValue: "implants",
    guideParagraphs: [
      "Replacing a missing tooth should feel predictable, not intimidating. Using cone-beam 3D imaging, we map nerve pathways and bone density to the sub-millimeter and print a custom surgical guide for pinpoint comfort.",
      "Most single-tooth placements take under an hour with local comfort numbing (or calm oral sedation if preferred). A breathable temporary keeps your smile natural while the implant bonds seamlessly with the jawbone.",
      "Once healed, we mill a custom porcelain crown matched to neighboring enamel shade and contour, restoring full chewing strength without trimming adjacent healthy teeth.",
    ],
    highlights: [
      "3D CBCT surgical guide for minimal trauma",
      "Biocompatible titanium or zirconia options",
      "Custom shade-matched porcelain final crown",
      "Transparent bundled fee incl. abutment & crown",
    ],
  },
  {
    id: "emergency-care",
    slug: "emergency-same-day-care",
    category: "Restorative",
    title: "Emergency Same-Day Care",
    shortTitle: "Same-Day Relief",
    duration: "Same day",
    startingPrice: 129,
    startingPriceLabel: "From $129 problem exam",
    description:
      "Reserved daily blocks for chipped teeth, sudden toothaches, lost crowns, or swelling, focused on immediate relief and clear next steps today.",
    keyBenefit: "Same-day diagnostic relief with calm, judgment-free urgent triage.",
    image: MEDIA.clinicLounge,
    funnelVisitValue: "emergency",
    guideParagraphs: [
      "Dental discomfort rarely waits for a convenient Tuesday. Every weekday we reserve dedicated urgent-care blocks so Austin patients experiencing pain, fracture, or a loose restoration can be seen the very same day.",
      "Upon arrival, we prioritize comfort first, capturing a targeted digital X-ray of only the affected tooth, gently numbing acute pain, and explaining conservative save-the-tooth options with upfront pricing before any procedure begins.",
      "If you call after hours, our automated SMS triage line collects a quick summary and holds the earliest morning chair so you never sit refreshing voicemail.",
    ],
    highlights: [
      "Dedicated daily urgent-care chair blocks",
      "Comfort-first numbing & targeted digital X-ray",
      "Upfront pricing before treatment begins",
      "After-hours SMS rapid morning priority hold",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                     SMILE CASES & PPO PAYMENT PLANNER                      */
/* -------------------------------------------------------------------------- */

export interface SmileCase {
  id: "whitening" | "aligners" | "veneers" | "implant";
  label: string;
  title: string;
  subtitle: string;
  baseCost: number;
  typicalCoveragePct: number;
  maxAnnualBenefit: number;
  timeline: string;
  sessions: string;
  image: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  outcomeNotes: string;
  clinicalCallouts: string[];
  funnelVisitValue: string;
}

export const SMILE_CASES: SmileCase[] = [
  {
    id: "whitening",
    label: "Whitening",
    title: "In-Office LED Brightening",
    subtitle: "Natural 4–6 shade lift calibrated with mineral desensitizer.",
    baseCost: 495,
    typicalCoveragePct: 0,
    maxAnnualBenefit: 0,
    timeline: "60 minutes",
    sessions: "1 studio visit",
    image: MEDIA.serviceWhitening,
    beforeLabel: "Baseline Shade A3",
    afterLabel: "Lifted Shade B1",
    beforeFilter: "sepia(0.32) saturate(0.88) brightness(0.92) contrast(0.96)",
    afterFilter: "brightness(1.06) contrast(1.05) saturate(1.02)",
    outcomeNotes:
      "Illustrative shade simulation showing warm coffee/tea stain neutralization without chalky over-bleaching.",
    clinicalCallouts: [
      "+5 shades average lift",
      "Hydroxyapatite enamel seal",
      "Take-home touch-up kit",
    ],
    funnelVisitValue: "whitening",
  },
  {
    id: "aligners",
    label: "Clear Aligners",
    title: "Full-Arch Clear Aligners",
    subtitle: "Balanced alignment & gentle bite refinement with invisible trays.",
    baseCost: 4200,
    typicalCoveragePct: 35,
    maxAnnualBenefit: 1500,
    timeline: "8–12 months",
    sessions: "4–6 check-ins",
    image: MEDIA.patient1,
    beforeLabel: "Mild Crowding & Warm Tone",
    afterLabel: "Aligned Arch & Bright Finish",
    beforeFilter: "sepia(0.24) saturate(0.84) brightness(0.93) contrast(0.95)",
    afterFilter: "brightness(1.05) contrast(1.06) saturate(1.05)",
    outcomeNotes:
      "Illustrative visualization. Most PPO orthodontic riders contribute up to $1,500 lifetime toward aligners.",
    clinicalCallouts: [
      "3D outcome preview first",
      "Whitening finish included",
      "Vivera-style retainers",
    ],
    funnelVisitValue: "clear-aligners",
  },
  {
    id: "veneers",
    label: "Porcelain Veneers",
    title: "4-Tooth Smile Harmony Set",
    subtitle: "Hand-layered ceramic symmetry for chips, spacing, and luminosity.",
    baseCost: 5800,
    typicalCoveragePct: 10,
    maxAnnualBenefit: 750,
    timeline: "2–3 weeks",
    sessions: "2 core visits + trial",
    image: MEDIA.serviceWhitening,
    beforeLabel: "Uneven Tone & Edge Wear",
    afterLabel: "Balanced Ceramic Harmony",
    beforeFilter: "sepia(0.38) saturate(0.82) brightness(0.9) contrast(0.94)",
    afterFilter: "brightness(1.08) contrast(1.07) saturate(1.04)",
    outcomeNotes:
      "Illustrative studio mock-up. Restorative fractures may unlock partial PPO coverage; cosmetic veneer fees stay itemized upfront.",
    clinicalCallouts: [
      "In-mouth trial mock-up",
      "Master Austin ceramist",
      "15+ yr durability rating",
    ],
    funnelVisitValue: "veneers",
  },
  {
    id: "implant",
    label: "Dental Implant",
    title: "Guided Single-Tooth Implant",
    subtitle: "Titanium root replacement + custom milled ceramic crown.",
    baseCost: 3900,
    typicalCoveragePct: 45,
    maxAnnualBenefit: 1800,
    timeline: "3–4 months",
    sessions: "3 guided visits",
    image: MEDIA.serviceImplants,
    beforeLabel: "Diagnostic 3D Bone Plan",
    afterLabel: "Guided Restoration Ready",
    beforeFilter: "grayscale(0.55) contrast(0.96) brightness(0.9)",
    afterFilter: "brightness(1.06) contrast(1.08) saturate(1.08)",
    outcomeNotes:
      "Illustrative CBCT-to-crown estimate. PPO plans often cover major restorative crowns and surgical guides up to the annual maximum.",
    clinicalCallouts: [
      "CBCT 3D guided placement",
      "Includes abutment & crown",
      "Protects adjacent enamel",
    ],
    funnelVisitValue: "implants",
  },
];

export interface DentalPlanEstimate {
  baseCost: number;
  estimatedInsuranceSavings: number;
  outOfPocketTotal: number;
  monthlyPayment: number;
  aprLabel: string;
  termMonths: number;
}

export function estimateDentalPlan(
  smileCase: SmileCase,
  hasPPO: boolean,
  financing12Mo: boolean
): DentalPlanEstimate {
  const rawCoverage = hasPPO
    ? Math.round((smileCase.baseCost * smileCase.typicalCoveragePct) / 100)
    : 0;
  const estimatedInsuranceSavings = hasPPO
    ? Math.min(rawCoverage, smileCase.maxAnnualBenefit)
    : 0;
  const outOfPocketTotal = Math.max(
    0,
    smileCase.baseCost - estimatedInsuranceSavings
  );
  const termMonths = financing12Mo ? 12 : 1;
  const monthlyPayment = financing12Mo
    ? Math.round(outOfPocketTotal / 12)
    : outOfPocketTotal;

  return {
    baseCost: smileCase.baseCost,
    estimatedInsuranceSavings,
    outOfPocketTotal,
    monthlyPayment,
    aprLabel: financing12Mo ? "0% APR · 12 mo" : "Due at visit",
    termMonths,
  };
}

/* -------------------------------------------------------------------------- */
/*                               PATIENT JOURNEY                              */
/* -------------------------------------------------------------------------- */

export interface JourneyStep {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  duration: string;
  comfortHighlight: string;
  description: string;
  details: string[];
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "scan",
    number: "01",
    title: "3D Digital Scan",
    shortLabel: "Digital Baseline",
    duration: "12 min",
    comfortHighlight: "Zero goopy trays · radiation-free",
    description:
      "We begin with gentle warm-light 3D imaging and ultra-low-dose radiographs so you can see exactly what we see in crystal clarity.",
    details: [
      "Private calm check-in lounge with herbal tea",
      "3D wand scan maps enamel & bite in 3 minutes",
      "Live chairside screen review, no guessing",
    ],
  },
  {
    id: "plan",
    number: "02",
    title: "Plain-English Plan",
    shortLabel: "Clear Options",
    duration: "15 min",
    comfortHighlight: "Written PPO estimate before care",
    description:
      "Your dentist walks through healthy areas first, flags true priorities, and presents transparent treatment options with zero pressure.",
    details: [
      "Preventive vs. optional cosmetic separation",
      "Exact PPO benefits verified while you sit",
      "12-month 0% payment preview on screen",
    ],
  },
  {
    id: "care",
    number: "03",
    title: "Gentle Chairside Care",
    shortLabel: "Calm Treatment",
    duration: "35–60 min",
    comfortHighlight: "Warm water · noise-canceling audio",
    description:
      "Whether it is a routine polish or a restorative visit, ergonomic memory-foam chairs and comfort numbing keep every minute unhurried.",
    details: [
      "Temperature-controlled ultrasonic hygiene",
      "Topical pre-numbing & optional sedation",
      "Ceiling displays & quiet acoustics",
    ],
  },
  {
    id: "recall",
    number: "04",
    title: "Preventive Recall",
    shortLabel: "Ongoing Health",
    duration: "Every 6 mo",
    comfortHighlight: "Smart SMS reminders · zero phone tag",
    description:
      "Before leaving, pick your ideal six-month cadence. Our automated check-ins track benefits before they expire and simplify rescheduling.",
    details: [
      "Automatic annual PPO benefit reminders",
      "2-way SMS scheduling directly with our desk",
      "Post-visit check-in text for any treatment",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                          DOCTORS, STATS & REVIEWS                          */
/* -------------------------------------------------------------------------- */

export interface ClinicDoctor {
  id: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  education: string;
  specialties: string[];
  image: string;
}

export const CLINIC_DOCTORS: ClinicDoctor[] = [
  {
    id: "dr-patel",
    name: "Dr. Rohan Patel",
    credentials: "DDS, FAGD",
    role: "Founder & Restorative Director",
    bio: "Known for explaining complex scans calmly and preserving natural enamel first. 14 years leading digitally guided implant and restorative care in Central Texas.",
    education: "UT Health San Antonio · Fellowship AGD",
    specialties: ["Guided Implants", "3D Diagnostics", "TMJ & Bite Harmony"],
    image: MEDIA.doctor1,
  },
  {
    id: "dr-morales",
    name: "Dr. Elena Morales",
    credentials: "DMD, AACD",
    role: "Lead Cosmetic & Preventive Dentist",
    bio: "Combines gentle preventive habits with hand-layered ceramic artistry so cosmetic refinements always look light-catching, healthy, and unmistakably natural.",
    education: "Penn Dental Medicine · AACD Member",
    specialties: ["Porcelain Veneers", "Clear Aligners", "Sensitivity-Safe Whitening"],
    image: MEDIA.doctor2,
  },
];

export const CLINIC_STATS = [
  { value: "4.9★", label: "412+ local patient reviews" },
  { value: "29 sec", label: "Avg. missed-call SMS reply" },
  { value: "100%", label: "Digital 3D tray-free scans" },
  { value: "Same-day", label: "Urgent care blocks held daily" },
] as const;

export interface PatientReview {
  id: string;
  name: string;
  treatment: string;
  date: string;
  rating: number;
  quote: string;
  avatar?: string;
  initials: string;
  accentTone: "lime" | "charcoal" | "pearl";
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    name: "Hannah Takahashi",
    treatment: "Clear Aligners & Whitening",
    date: "Verified Visit · 2 weeks ago",
    rating: 5,
    quote:
      "I avoided dentists for four years out of sheer anxiety. Walking into Vela felt like a quiet design studio, Dr. Morales walked me through my 3D scan calmly, and there was zero pressure on anything.",
    avatar: MEDIA.patient1,
    initials: "HT",
    accentTone: "lime",
  },
  {
    id: "rev-2",
    name: "David Kowalski",
    treatment: "Routine Exam & 3D Scan",
    date: "Verified Visit · Last month",
    rating: 5,
    quote:
      "Best dental checkup I have ever had. They texted my PPO breakdown before I even sat down, showed me an old crown hairline on the screen, and the warm-water cleaning was genuinely effortless.",
    initials: "DK",
    accentTone: "charcoal",
  },
  {
    id: "rev-3",
    name: "Priya Subramanian",
    treatment: "Same-Day Emergency Relief",
    date: "Verified Visit · 3 weeks ago",
    rating: 5,
    quote:
      "Chipped a molar on a Thursday night, got an instant text reply from their desk, and Dr. Patel had me comfortable and restored before noon Friday. Transparent down to the dollar.",
    initials: "PS",
    accentTone: "pearl",
  },
  {
    id: "rev-4",
    name: "Marcus Bennett",
    treatment: "Guided Dental Implant",
    date: "Verified Visit · 2 months ago",
    rating: 5,
    quote:
      "The 3D-guided implant placement was surprisingly calm and quick. Every check-in text felt thoughtful and personal, and my crown matches my natural teeth so closely I forget which one it is.",
    initials: "MB",
    accentTone: "charcoal",
  },
];

/* -------------------------------------------------------------------------- */
/*                                    FAQS                                    */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-insurance",
    question: "Which dental insurance plans do you accept?",
    answer:
      "We are in-network with Delta Dental PPO, Cigna PPO, Aetna PPO, MetLife PDP Plus, and Guardian PPO, and we file claims electronically for virtually all other out-of-network PPO plans. You receive a plain-English coverage estimate before any non-emergency treatment begins.",
  },
  {
    id: "faq-first-visit",
    question: "What happens during a first new-patient visit?",
    answer:
      "Plan on about 50 unhurried minutes. We start with a radiation-free 3D wellness scan and low-dose digital X-rays, complete a gentle ultrasonic cleaning (unless deeper gum care is needed), and sit down to review healthy areas and options with transparent pricing.",
  },
  {
    id: "faq-anxiety",
    question: "I feel anxious at the dentist—how do you keep visits calm?",
    answer:
      "Everything in our studio is built for comfort: sunlit quiet suites, warm-water scalers, topical pre-numbing gel, noise-canceling headphones, zero-pressure explanations, and an agreed hand-raise pause signal. Mild oral sedation is also available for longer restorative visits.",
  },
  {
    id: "faq-emergency",
    question: "Do you handle dental emergencies same day?",
    answer:
      "Yes. We reserve dedicated urgent-care blocks every weekday for toothaches, cracked fillings, knocked or chipped teeth, and swelling. Submit the rapid booking form or text our line after hours to hold the earliest morning slot.",
  },
  {
    id: "faq-financing",
    question: "Do you offer payment plans if I don't have insurance?",
    answer:
      "Yes, self-pay patients receive transparent bundle rates plus access to our 12-month 0% APR financing on clear aligners, crowns, veneers, and implants. Routine exams start at $149 including digital X-rays and your 3D wellness scan.",
  },
  {
    id: "faq-demo",
    question: "Is Vela Dental Studio a real clinic or a concept demo?",
    answer:
      "Vela Dental Studio is a fictional concept demo built to showcase how a modern dental practice pairs calm architectural branding with an interactive Smile Payment Planner, New Patient Booking Funnel, and automated Dental CRM pipeline. No real bookings, SMS messages, or insurance checks are processed.",
  },
];

/* -------------------------------------------------------------------------- */
/*                      NEW PATIENT FUNNEL & LEAD SCORING                     */
/* -------------------------------------------------------------------------- */

export interface FunnelOption {
  value: string;
  label: string;
  sublabel: string;
  baseValue: number;
}

export const FUNNEL_VISIT_OPTIONS: FunnelOption[] = [
  {
    value: "routine-exam",
    label: "New Patient Exam & 3D Scan",
    sublabel: "Checkup, X-rays & gentle cleaning",
    baseValue: 320,
  },
  {
    value: "whitening",
    label: "In-Office Whitening",
    sublabel: "1-hour sensitivity-safe LED lift",
    baseValue: 495,
  },
  {
    value: "clear-aligners",
    label: "Clear Aligners Consult",
    sublabel: "Free 3D simulation & ortho check",
    baseValue: 4200,
  },
  {
    value: "veneers",
    label: "Porcelain Veneers Consult",
    sublabel: "Smile harmony design & mock-up",
    baseValue: 5800,
  },
  {
    value: "implants",
    label: "Dental Implant Evaluation",
    sublabel: "3D CBCT scan & replacement plan",
    baseValue: 3900,
  },
  {
    value: "emergency",
    label: "Same-Day Pain / Emergency",
    sublabel: "Urgent exam, X-ray & relief",
    baseValue: 850,
  },
];

export interface InsuranceOption {
  value: string;
  label: string;
  sublabel: string;
  estCoveragePct: number;
  maxBenefit: number;
}

export const FUNNEL_INSURANCE_OPTIONS: InsuranceOption[] = [
  {
    value: "delta-ppo",
    label: "Delta Dental PPO",
    sublabel: "In-network · Instant check",
    estCoveragePct: 45,
    maxBenefit: 1500,
  },
  {
    value: "cigna-aetna-ppo",
    label: "Cigna / Aetna / MetLife PPO",
    sublabel: "In-network · Electronic claim",
    estCoveragePct: 40,
    maxBenefit: 1500,
  },
  {
    value: "other-ppo",
    label: "Other PPO Insurance",
    sublabel: "We verify benefits for you",
    estCoveragePct: 30,
    maxBenefit: 1200,
  },
  {
    value: "self-pay",
    label: "Self-Pay / 0% Financing",
    sublabel: "Bundle pricing · 12-mo 0% APR",
    estCoveragePct: 0,
    maxBenefit: 0,
  },
];

export const FUNNEL_CONCERN_OPTIONS = [
  {
    value: "routine-refresh",
    label: "Keep my smile healthy",
    sublabel: "Preventive exam & calm cleaning",
  },
  {
    value: "brighter-straighter",
    label: "Brighter or straighter smile",
    sublabel: "Cosmetic upgrade or event prep",
  },
  {
    value: "sensitivity-anxiety",
    label: "Sensitive teeth / dental anxiety",
    sublabel: "Gentle care, extra comfort pauses",
  },
  {
    value: "pain-broken",
    label: "Pain, chip, or missing tooth",
    sublabel: "Fast restorative evaluation",
  },
] as const;

export const FUNNEL_TIMELINE_OPTIONS = [
  {
    value: "asap",
    label: "ASAP / This Week",
    sublabel: "Earliest available chair block",
  },
  {
    value: "two-weeks",
    label: "Within 2–3 Weeks",
    sublabel: "Flexible morning or afternoon",
  },
  {
    value: "next-month",
    label: "Next Month",
    sublabel: "Planning ahead / upcoming event",
  },
] as const;

export const CHAIR_SLOTS = [
  { id: "thu-1030", day: "Thu", date: "This Thu", time: "10:30 AM", provider: "Dr. Morales" },
  { id: "thu-1400", day: "Thu", date: "This Thu", time: "2:00 PM", provider: "Dr. Patel" },
  { id: "fri-0915", day: "Fri", date: "This Fri", time: "9:15 AM", provider: "Dr. Morales" },
  { id: "sat-1000", day: "Sat", date: "This Sat", time: "10:00 AM", provider: "Dr. Patel" },
] as const;

export interface LeadScoreInput {
  visitType: string;
  insurance: string;
  concern: string;
  timeline: string;
}

export interface LeadScoreResult {
  score: number;
  tier: "Priority" | "High-Value" | "Standard";
  estimatedCaseValue: number;
  estimatedInsuranceSavings: number;
  estimatedPatientPortion: number;
  monthly0Apr: number;
  summaryNote: string;
  recommendedChairDuration: string;
  visitLabel: string;
  insuranceLabel: string;
}

export function scoreDentalLead(input: LeadScoreInput): LeadScoreResult {
  const visit =
    FUNNEL_VISIT_OPTIONS.find((v) => v.value === input.visitType) ??
    FUNNEL_VISIT_OPTIONS[0];
  const ins =
    FUNNEL_INSURANCE_OPTIONS.find((i) => i.value === input.insurance) ??
    FUNNEL_INSURANCE_OPTIONS[0];

  let score = 58;
  if (visit.baseValue >= 3500) score += 20;
  else if (visit.value === "emergency") score += 24;
  else if (visit.value === "whitening") score += 10;
  else score += 6;

  if (ins.value === "delta-ppo" || ins.value === "cigna-aetna-ppo") score += 10;
  if (input.timeline === "asap") score += 12;
  else if (input.timeline === "two-weeks") score += 7;
  if (input.concern === "pain-broken") score += 8;

  score = Math.min(99, score);

  const tier: LeadScoreResult["tier"] =
    score >= 86 ? "Priority" : score >= 74 ? "High-Value" : "Standard";

  const isPreventive = visit.value === "routine-exam";
  const isWhitening = visit.value === "whitening";

  let estimatedInsuranceSavings = 0;
  if (ins.estCoveragePct > 0) {
    if (isPreventive) {
      estimatedInsuranceSavings = 171;
    } else if (isWhitening) {
      estimatedInsuranceSavings = 0;
    } else {
      estimatedInsuranceSavings = Math.min(
        Math.round((visit.baseValue * ins.estCoveragePct) / 100),
        ins.maxBenefit
      );
    }
  }

  const estimatedPatientPortion = Math.max(
    0,
    visit.baseValue - estimatedInsuranceSavings
  );
  const monthly0Apr =
    estimatedPatientPortion > 500
      ? Math.round(estimatedPatientPortion / 12)
      : estimatedPatientPortion;

  const recommendedChairDuration =
    visit.value === "emergency"
      ? "45 min urgent block"
      : visit.value === "routine-exam"
        ? "50 min suite + 3D scan"
        : visit.value === "whitening"
          ? "60 min LED suite"
          : "40 min 3D consult + mock-up";

  const summaryNote =
    visit.value === "emergency"
      ? "Flagged for same-day comfort triage & front-desk SMS priority."
      : visit.baseValue >= 3500
        ? "High-value restorative/cosmetic case — auto-queue 3D scan & PPO benefit check."
        : isWhitening
          ? "Cosmetic brightening inquiry — pair with shade-mapping welcome text."
          : "Standard new-patient exam — auto-send digital intake & PPO check link.";

  return {
    score,
    tier,
    estimatedCaseValue: visit.baseValue,
    estimatedInsuranceSavings,
    estimatedPatientPortion,
    monthly0Apr,
    summaryNote,
    recommendedChairDuration,
    visitLabel: visit.label,
    insuranceLabel: ins.label,
  };
}

export function buildSmsPreview(
  firstName: string,
  score: LeadScoreResult,
  slotLabel?: string
): string {
  const safeName = firstName.trim() || "there";
  if (slotLabel) {
    return `Hi ${safeName}! Vela Dental Studio held ${slotLabel} for your ${score.visitLabel}. We're running your ${score.insuranceLabel} pre-check now (est. $${score.estimatedInsuranceSavings.toLocaleString()} coverage). Reply YES to lock in & get your 60-sec intake link.`;
  }
  return `Hi ${safeName}! Thanks for reaching out to Vela Dental Studio. We received your ${score.visitLabel} request (${score.insuranceLabel}). Does Thursday at 2:00 PM or Friday at 9:15 AM work best? Reply here to claim a chair.`;
}

export function buildWebhookPayload(params: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  visitType: string;
  insurance: string;
  concern: string;
  timeline: string;
  slotLabel?: string;
  score: LeadScoreResult;
}): Record<string, unknown> {
  return {
    event: "patient.intake_qualified",
    source: "vela_dental_web_funnel",
    timestamp: new Date().toISOString(),
    patient: {
      name: `${params.firstName} ${params.lastName}`.trim(),
      email: params.email,
      phone: params.phone,
    },
    routing: {
      pipeline: "Austin New Patients",
      stage: params.slotLabel ? "chair-booked" : "insurance-checked",
      assigned_desk: "Brookdale Front Desk",
      priority_tier: params.score.tier,
      lead_score: params.score.score,
    },
    clinical_intent: {
      visit_type: params.visitType,
      visit_label: params.score.visitLabel,
      insurance_carrier: params.score.insuranceLabel,
      concern_tag: params.concern,
      timeline: params.timeline,
      held_chair_slot: params.slotLabel ?? null,
    },
    estimate_usd: {
      case_value: params.score.estimatedCaseValue,
      est_ppo_savings: params.score.estimatedInsuranceSavings,
      est_patient_portion: params.score.estimatedPatientPortion,
      monthly_0_apr: params.score.monthly0Apr,
    },
    automations_triggered: [
      "crm.contact_upsert",
      "eligibility.ppo_precheck_queued",
      "sms.speed_to_lead_dispatched",
      "chair.calendar_hold_created",
    ],
  };
}

/* -------------------------------------------------------------------------- */
/*                       DENTAL CRM DASHBOARD SEED                        */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "new-patient"
  | "insurance-checked"
  | "chair-booked"
  | "treatment-plan"
  | "accepted"
  | "no-show-lost";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "new-patient",
    label: "New Patient",
    shortLabel: "New",
    description: "Web intake or missed-call SMS captured",
  },
  {
    id: "insurance-checked",
    label: "Insurance Checked",
    shortLabel: "Verified",
    description: "PPO eligibility & co-pay estimate ready",
  },
  {
    id: "chair-booked",
    label: "Chair Booked",
    shortLabel: "Booked",
    description: "Confirmed chair time + intake link sent",
  },
  {
    id: "treatment-plan",
    label: "Treatment Plan",
    shortLabel: "Presented",
    description: "3D scan complete · financing offered",
  },
  {
    id: "accepted",
    label: "Accepted",
    shortLabel: "Accepted",
    description: "Treatment plan accepted & scheduled",
  },
  {
    id: "no-show-lost",
    label: "No-Show / Lost",
    shortLabel: "Lost",
    description: "Missed visit or declined treatment",
  },
];

export interface CrmMessage {
  id: string;
  sender: "patient" | "clinic" | "ai";
  text: string;
  time: string;
}

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  visitLabel: string;
  insurance: string;
  caseValue: number;
  estCoverage: number;
  score: number;
  stage: CrmStageId;
  source: string;
  createdAt: string;
  chairSlot?: string;
  isLiveSubmission?: boolean;
  messages: CrmMessage[];
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "lead-impl-1",
    name: "Rachel Zimmerman",
    phone: "(512) 555-0192",
    email: "rachel.z@example.com",
    visitLabel: "Dental Implant Evaluation",
    insurance: "Delta Dental PPO",
    caseValue: 3900,
    estCoverage: 1500,
    score: 94,
    stage: "treatment-plan",
    source: "Smile Planner",
    createdAt: "14m ago",
    chairSlot: "Completed · 3D CBCT Ready",
    messages: [
      {
        id: "m1",
        sender: "clinic",
        text: "Hi Rachel! Dr. Patel finished your 3D implant plan. With Delta PPO, your est. portion is $2,400 ($200/mo at 0% APR).",
        time: "11:18 AM",
      },
      {
        id: "m2",
        sender: "patient",
        text: "That's much clearer than the other quote I got. Can we reserve next Tuesday morning?",
        time: "11:24 AM",
      },
      {
        id: "m3",
        sender: "ai",
        text: "Absolutely! Held Tuesday 9:00 AM with Dr. Patel for your guided placement. Want me to send the comfort prep guide?",
        time: "11:24 AM",
      },
    ],
  },
  {
    id: "lead-ven-2",
    name: "Camila Herrera",
    phone: "(512) 555-0174",
    email: "camila.h@example.com",
    visitLabel: "Porcelain Veneers Consult",
    insurance: "Self-Pay / 0% Financing",
    caseValue: 5800,
    estCoverage: 0,
    score: 91,
    stage: "chair-booked",
    source: "Instagram Ad",
    createdAt: "38m ago",
    chairSlot: "Thu 2:00 PM · Dr. Morales",
    messages: [
      {
        id: "m1",
        sender: "patient",
        text: "Looking for 4 natural upper veneers before my sister's wedding in August.",
        time: "10:42 AM",
      },
      {
        id: "m2",
        sender: "ai",
        text: "Exciting timing! Dr. Morales held Thu 2:00 PM for your digital preview & mock-up. 12-mo 0% APR comes out to ~$483/mo.",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: "lead-ali-3",
    name: "Noah Lindholm",
    phone: "(512) 555-0166",
    email: "noah.l@example.com",
    visitLabel: "Clear Aligners Consult",
    insurance: "Cigna / Aetna / MetLife PPO",
    caseValue: 4200,
    estCoverage: 1500,
    score: 88,
    stage: "insurance-checked",
    source: "Google Search",
    createdAt: "1h ago",
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Hi Noah! Good news: your Cigna PPO shows $1,500 lifetime ortho credit eligible toward Clear Aligners.",
        time: "10:05 AM",
      },
      {
        id: "m2",
        sender: "patient",
        text: "Nice! Do you include retainers at the end?",
        time: "10:12 AM",
      },
    ],
  },
  {
    id: "lead-imp-4",
    name: "Trevor Okafor",
    phone: "(512) 555-0128",
    email: "trevor.o@example.com",
    visitLabel: "Dental Implant Evaluation",
    insurance: "Delta Dental PPO",
    caseValue: 7800,
    estCoverage: 1500,
    score: 96,
    stage: "treatment-plan",
    source: "Referral",
    createdAt: "2h ago",
    chairSlot: "Plan Sent · 2 Implants",
    messages: [
      {
        id: "m1",
        sender: "clinic",
        text: "Trevor, your 2-tooth implant bundle estimate & 0% monthly breakdown are waiting in your patient portal.",
        time: "9:30 AM",
      },
    ],
  },
  {
    id: "lead-emg-5",
    name: "Maya Patel",
    phone: "(512) 555-0155",
    email: "maya.p@example.com",
    visitLabel: "Same-Day Pain / Emergency",
    insurance: "Other PPO Insurance",
    caseValue: 1150,
    estCoverage: 450,
    score: 89,
    stage: "chair-booked",
    source: "Missed-Call SMS",
    createdAt: "2h ago",
    chairSlot: "Today 3:15 PM · Urgent Block",
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Sorry we just missed your call! Are you calling about tooth pain or a routine visit? Reply here for same-day priority.",
        time: "9:11 AM",
      },
      {
        id: "m2",
        sender: "patient",
        text: "Upper molar cracked on almonds, hurting with cold water.",
        time: "9:12 AM",
      },
      {
        id: "m3",
        sender: "clinic",
        text: "Got you covered. We held our 3:15 PM urgent block today with Dr. Patel.",
        time: "9:14 AM",
      },
    ],
  },
  {
    id: "lead-exm-6",
    name: "Jordan Ellis",
    phone: "(512) 555-0149",
    email: "jordan.e@example.com",
    visitLabel: "In-Office Whitening",
    insurance: "Self-Pay / 0% Financing",
    caseValue: 495,
    estCoverage: 0,
    score: 71,
    stage: "new-patient",
    source: "Website Funnel",
    createdAt: "3h ago",
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Hi Jordan! Thanks for asking about LED whitening at Vela Dental Studio. Ready to grab a 60-min slot this week?",
        time: "8:50 AM",
      },
    ],
  },
  {
    id: "lead-exm-7",
    name: "Sofia Alvarez",
    phone: "(512) 555-0181",
    email: "sofia.a@example.com",
    visitLabel: "New Patient Exam & 3D Scan",
    insurance: "Delta Dental PPO",
    caseValue: 1320,
    estCoverage: 520,
    score: 78,
    stage: "new-patient",
    source: "Google Maps",
    createdAt: "4h ago",
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Welcome Sofia! Reply with your Delta member ID and we'll verify preventive coverage before your first visit.",
        time: "8:05 AM",
      },
    ],
  },
];

export const CRM_SIMULATED_LEADS: Omit<CrmLead, "id" | "createdAt">[] = [
  {
    name: "Daniel Kim",
    phone: "(512) 555-0199",
    email: "daniel.k@example.com",
    visitLabel: "Clear Aligners Consult",
    insurance: "Delta Dental PPO",
    caseValue: 4200,
    estCoverage: 1500,
    score: 92,
    stage: "new-patient",
    source: "Missed-Call SMS",
    messages: [
      {
        id: "sim-1",
        sender: "ai",
        text: "Hi Daniel! Sorry we missed your call at Vela Dental Studio. How can we help? Checkup, aligners, or urgent pain?",
        time: "Just now",
      },
      {
        id: "sim-2",
        sender: "patient",
        text: "Interested in clear aligners and seeing if Delta covers part of it.",
        time: "Just now",
      },
    ],
  },
  {
    name: "Hannah Brooks",
    phone: "(512) 555-0137",
    email: "hannah.b@example.com",
    visitLabel: "Porcelain Veneers Consult",
    insurance: "Self-Pay / 0% Financing",
    caseValue: 5800,
    estCoverage: 0,
    score: 90,
    stage: "new-patient",
    source: "Meta Smile Ad",
    messages: [
      {
        id: "sim-1",
        sender: "ai",
        text: "Hi Hannah! We reserved your Smile Harmony consult link. Prefer Thursday 2 PM or Saturday 10 AM?",
        time: "Just now",
      },
    ],
  },
  {
    name: "Omar Haddad",
    phone: "(512) 555-0170",
    email: "omar.h@example.com",
    visitLabel: "Same-Day Pain / Emergency",
    insurance: "Cigna / Aetna / MetLife PPO",
    caseValue: 1450,
    estCoverage: 650,
    score: 95,
    stage: "new-patient",
    source: "Urgent Web Form",
    messages: [
      {
        id: "sim-1",
        sender: "ai",
        text: "Hi Omar, urgent alert received. Our front desk is checking your Cigna PPO and holding our next emergency block today.",
        time: "Just now",
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                     ORVESSA 10-SECTION PREMIUM EXPORTS                     */
/* -------------------------------------------------------------------------- */

export const ORVESSA_MARQUEE_ITEMS = [
  "Dental Hygiene",
  "Teeth Whitening",
  "Dental Implants",
  "Root Canal Treatment",
  "Tooth Extraction",
  "Cosmetic Dentistry",
] as const;

export interface OrvessaService {
  id: string;
  tag: "PREVENTIVE" | "COSMETIC" | "RESTORATIVE" | "ORAL SURGERY";
  title: string;
  shortTitle: string;
  ctaLabel: string;
  duration: string;
  startingPriceLabel: string;
  description: string;
  image: string;
  imagePosition?: string;
  imageZoom?: string;
  funnelVisitValue: string;
  guideParagraphs: string[];
  highlights: string[];
}

export const ORVESSA_SERVICES: OrvessaService[] = [
  {
    id: "general-dentistry",
    tag: "PREVENTIVE",
    title: "General Dentistry",
    shortTitle: "General Exam",
    ctaLabel: "Explore General Dentistry",
    duration: "50 min",
    startingPriceLabel: "From $149 (or $0 w/ PPO)",
    description:
      "Routine examinations, professional cleaning, and preventive care to support long-term oral health.",
    image: MEDIA.servicePreventive,
    imagePosition: "object-center",
    funnelVisitValue: "routine-exam",
    guideParagraphs: [
      "Every checkup takes place in a sunlit private suite rather than a rushed bay. Using a wand-sized 3D intraoral scanner, we map enamel, bite alignment, and gum health in minutes with zero goopy trays.",
      "After a gentle warm-water ultrasonic cleaning, your dentist walks through crisp chairside imagery in plain language, highlighting what is healthy first and flagging anything worth watching early.",
      "Most major PPO plans cover routine preventive visits at 100%. Self-pay patients receive an upfront bundled rate including low-dose digital X-rays and a wellness scan.",
    ],
    highlights: [
      "Radiation-free 3D digital wellness scan",
      "Warm-water ultrasonic gentle cleaning",
      "Written PPO coverage breakdown same day",
      "Oral cancer & TMJ alignment screening",
    ],
  },
  {
    id: "teeth-whitening",
    tag: "COSMETIC",
    title: "Teeth Whitening",
    shortTitle: "Whitening",
    ctaLabel: "Explore Teeth Whitening",
    duration: "60 min",
    startingPriceLabel: "From $495",
    description:
      "A smile-brightening treatment planned around your teeth, sensitivity comfort, and natural shade goals.",
    image: MEDIA.serviceWhitening,
    imagePosition: "object-[50%_72%]",
    imageZoom: "scale-[1.28] origin-[50%_72%]",
    funnelVisitValue: "whitening",
    guideParagraphs: [
      "We pair soothing desensitizing barriers with a balanced whitening gel activated by cool-spectrum LED light, lifting up to six natural shades in one calm studio session.",
      "Your baseline shade is matched in natural daylight so results look luminous and authentic, never chalky or overly artificial.",
      "Take-home nano-hydroxyapatite remineralizing trays are included for gentle touch-ups before weddings, portraits, or annual cleanings.",
    ],
    highlights: [
      "Desensitizing mineral prep before every cycle",
      "Natural-daylight custom shade mapping",
      "Includes take-home touch-up tray kit",
      "Safe for sensitive teeth & enamel",
    ],
  },
  {
    id: "dental-implants",
    tag: "RESTORATIVE",
    title: "Dental Implants",
    shortTitle: "Implants",
    ctaLabel: "Explore Dental Implants",
    duration: "Guided 3D",
    startingPriceLabel: "From $3,400 complete",
    description:
      "A carefully planned option for replacing missing teeth and restoring confident everyday function.",
    image: MEDIA.serviceImplants,
    imagePosition: "object-center",
    funnelVisitValue: "implants",
    guideParagraphs: [
      "Using cone-beam 3D imaging, we map nerve pathways and bone density to the sub-millimeter and print a custom surgical guide for pinpoint comfort and predictable recovery.",
      "Single-tooth placement typically takes under an hour with local comfort numbing (or optional mild sedation). A natural-looking temporary preserves your smile while healing completes.",
      "Your final ceramic crown is custom-milled and shade-matched to neighboring teeth, restoring full bite strength without trimming healthy adjacent enamel.",
    ],
    highlights: [
      "3D CBCT surgical guide for minimal trauma",
      "Biocompatible titanium or zirconia options",
      "Custom shade-matched porcelain final crown",
      "Transparent bundled fee incl. abutment & crown",
    ],
  },
  {
    id: "root-canal",
    tag: "RESTORATIVE",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    ctaLabel: "Explore Root Canal",
    duration: "60–75 min",
    startingPriceLabel: "Est. $950 (PPO eligible)",
    description:
      "Gentle treatment designed to address infection inside a tooth and help preserve your natural smile.",
    image: MEDIA.heroClinic,
    imagePosition: "object-[72%_45%]",
    funnelVisitValue: "emergency",
    guideParagraphs: [
      "Modern endodontic care feels calm and predictable, similar in comfort to placing a routine filling. Thorough topical pre-numbing and gentle local anesthesia ensure you stay relaxed throughout.",
      "Using high-magnification illumination and digital radiography, we carefully remove inflamed tissue, disinfect the root canals, and seal the tooth to prevent future sensitivity.",
      "Preserving your natural tooth structure helps maintain jaw alignment and chewing comfort for decades to come.",
    ],
    highlights: [
      "Comfort-first pre-numbing & quiet acoustics",
      "Targeted low-dose digital diagnostics",
      "Designed to save your natural tooth",
      "Same-day urgent relief blocks held daily",
    ],
  },
  {
    id: "tooth-extraction",
    tag: "ORAL SURGERY",
    title: "Tooth Extraction",
    shortTitle: "Extraction",
    ctaLabel: "Explore Tooth Extraction",
    duration: "45 min",
    startingPriceLabel: "From $245",
    description:
      "Gentle, considered care when a tooth cannot be preserved, with clear comfort and recovery steps.",
    image: MEDIA.serviceImplants,
    imagePosition: "object-[16%_42%]",
    imageZoom: "scale-[1.42] origin-[16%_42%]",
    funnelVisitValue: "emergency",
    guideParagraphs: [
      "When a severely damaged or wisdom tooth cannot be safely saved, we walk through every image clearly first and discuss gentle removal alongside future replacement options if needed.",
      "Atraumatic techniques protect surrounding bone and gum tissue, making healing noticeably smoother and reducing post-visit swelling.",
      "You leave with printed and texted aftercare check-ins, plus direct SMS access to our Austin clinical desk if any question arises while recovering.",
    ],
    highlights: [
      "Atraumatic bone-preserving technique",
      "Local comfort numbing & optional calm sedation",
      "Clear post-visit recovery instructions via SMS",
      "Future implant or bridge planning included",
    ],
  },
  {
    id: "cosmetic-dentistry",
    tag: "COSMETIC",
    title: "Cosmetic Dentistry",
    shortTitle: "Cosmetic Care",
    ctaLabel: "Explore Cosmetic Dentistry",
    duration: "2 visits",
    startingPriceLabel: "From $158/mo (0% APR)",
    description:
      "Personalized options including clear aligners and porcelain veneers to help you feel confident smiling.",
    image: MEDIA.patient1,
    imagePosition: "object-[50%_72%]",
    funnelVisitValue: "veneers",
    guideParagraphs: [
      "Cosmetic dentistry at Vela begins with facial harmony and enamel preservation. Whether straightening spacing with clear aligners or crafting ultra-thin porcelain veneers, every detail stays unmistakably yours.",
      "Before finalizing any shape, you preview a digital simulation or removable in-mouth mock-up in natural light so there are zero surprises.",
      "Flexible 12-month 0% APR plans and PPO orthodontic credits make long-lasting smile refinements approachable and transparent.",
    ],
    highlights: [
      "Live 3D preview or trial mock-up first",
      "Conservative, enamel-preserving prep",
      "Clear aligners & master-layered veneers",
      "12-month 0% APR transparent financing",
    ],
  },
];

export interface SmileStoryCard {
  id: "whitening" | "aligners" | "veneers" | "implant";
  title: string;
  tag: string;
  caption: string;
  image: string;
  imagePosition: string;
  timeline: string;
  visits: string;
  summary: string;
  outcomes: string[];
  funnelVisitValue: string;
}

export const SMILE_STORY_CARDS: SmileStoryCard[] = [
  {
    id: "whitening",
    title: "Whitening Refresh",
    tag: "1-Hour Visit",
    caption: "Whitening Refresh",
    image: MEDIA.serviceWhitening,
    imagePosition: "object-[50%_68%]",
    timeline: "60 minutes",
    visits: "1 studio visit",
    summary:
      "Balanced LED brightening paired with desensitizing hydroxyapatite minerals to gently lift everyday coffee and tea staining while preserving natural translucency.",
    outcomes: [
      "Up to 4–6 natural shade lift",
      "Desensitizing mineral enamel seal",
      "Take-home touch-up trays included",
    ],
    funnelVisitValue: "whitening",
  },
  {
    id: "implant",
    title: "Restorative Care",
    tag: "CBCT Guided",
    caption: "Restorative Care",
    image: MEDIA.serviceImplants,
    imagePosition: "object-[26%_45%]",
    timeline: "3–4 months",
    visits: "3 guided visits",
    summary:
      "3D CBCT-planned titanium implant and custom-milled ceramic crown designed to blend invisibly alongside natural teeth and protect surrounding bone.",
    outcomes: [
      "Sub-millimeter 3D surgical guide",
      "Custom shade-matched ceramic crown",
      "PPO major restorative eligible",
    ],
    funnelVisitValue: "implants",
  },
  {
    id: "aligners",
    title: "Smile Alignment",
    tag: "Clear Trays",
    caption: "Smile Alignment",
    image: MEDIA.doctor2,
    imagePosition: "object-[50%_28%]",
    timeline: "8–12 months",
    visits: "4–6 check-ins",
    summary:
      "Discreet custom-trimmed aligners plotted from a radiation-free 3D scan, refining mild crowding and bite balance with fewer in-clinic visits.",
    outcomes: [
      "Digital outcome preview before tray one",
      "Includes finishing whitening kit",
      "Up to $1,500 PPO ortho credit eligible",
    ],
    funnelVisitValue: "clear-aligners",
  },
  {
    id: "veneers",
    title: "Cosmetic Detail",
    tag: "Custom Ceramic",
    caption: "Cosmetic Detail",
    image: MEDIA.servicePreventive,
    imagePosition: "object-[46%_18%]",
    timeline: "2–3 weeks",
    visits: "2 visits + trial",
    summary:
      "Chairside shade planning and removable trial mock-ups crafted with master Austin ceramists to harmonize worn edges, small chips, and symmetry.",
    outcomes: [
      "Try-on mock-up approved in daylight",
      "Conservative enamel-preserving design",
      "Hand-layered natural light reflection",
    ],
    funnelVisitValue: "veneers",
  },
];

