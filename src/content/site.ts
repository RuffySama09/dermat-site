import {
  Award,
  BookOpenText,
  CalendarDays,
  Languages,
  MapPin,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Timer,
  UserRoundCheck
} from "lucide-react";

export const siteConfig = {
  name: "Dr. Shankar Datturao Desai",
  title: "Consultant Dermatologist in Malleshwaram, Bangalore",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://drshankardesai.com",
  description:
    "Personal professional website of Dr. Shankar Datturao Desai, Consultant Dermatologist with 42 years of experience in dermatology, laser surgery, scars, pigmentation, acne, vitiligo surgery, and skin infections.",
  keywords: [
    "Best Dermatologist in Bangalore",
    "Dermatologist in Malleshwaram",
    "CO2 Laser Specialist Bangalore",
    "Scar Treatment Bangalore",
    "Keloid Treatment Bangalore",
    "Vitiligo Surgery Bangalore",
    "Experienced Dermatologist Bangalore"
  ],
  doctor: {
    name: "Dr. Shankar Datturao Desai",
    role: "Consultant Dermatologist",
    experience: "42 years",
    currentPosition:
      "Consultant Dermatologist at Manipal Hospitals, Malleshwaram, Bangalore",
    registration: "Karnataka Medical Council Registration No. 21274",
    qualifications: [
      "MBBS from Jagadguru Jayadeva Murugarajendra Medical College (JJM), Davangere",
      "MD in Dermatology, Venereology, and Leprosy from JJM, Davangere"
    ],
    languages: ["English", "Kannada", "Hindi"]
  },
  contact: {
    address:
      "5/2, 13th Cross Road, 8th Main Road, Malleshwaram, Bengaluru, Karnataka 560003",
    city: "Bangalore",
    region: "Karnataka",
    country: "India",
    hours: "Monday to Saturday, 10:00 AM - 07:00 PM",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Manipal+Hospital+Malleshwaram+5%2F2+13th+Cross+Road+8th+Main+Road+Malleshwaram+Bengaluru+560003",
    appointmentUrl: "/contact#appointment-form"
  }
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/laser-scar-solutions", label: "Laser & Scar" },
  { href: "/research-publications", label: "Research" },
  { href: "/patient-experience", label: "Experience" },
  { href: "/clinics-consultation", label: "Clinics" },
  { href: "/insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Book" }
];

export const trustSignals = [
  {
    label: "42 years",
    detail: "clinical dermatology experience",
    icon: Award
  },
  {
    label: "KMC 21274",
    detail: "registered medical practitioner",
    icon: ShieldCheck
  },
  {
    label: "Manipal Hospitals",
    detail: "Malleshwaram consultation",
    icon: MapPin
  },
  {
    label: "3 languages",
    detail: "English, Kannada, Hindi",
    icon: Languages
  }
];

export const stats = [
  { value: 42, suffix: "+", label: "years in dermatology" },
  { value: 10, suffix: "+", label: "advanced treatment areas" },
  { value: 4, suffix: "", label: "professional memberships" },
  { value: 3, suffix: "", label: "patient languages" }
];

export const philosophyPillars = [
  {
    title: "Diagnosis before drama",
    text: "A careful dermatology consultation begins with listening, inspection, pattern recognition, and restraint. The goal is clarity before intervention."
  },
  {
    title: "Precision with empathy",
    text: "Modern procedures and laser-based care are approached with measured judgment, patient comfort, and realistic recovery expectations."
  },
  {
    title: "Continuity of trust",
    text: "Four decades of practice shape a calm, direct, and deeply patient-centered clinical experience."
  }
];

export const memberships = [
  "Indian Association of Dermatologists, Venereologists and Leprologists (IADVL)",
  "Indian Association of Leprologists",
  "Indian Epilepsy Association",
  "Bangalore Dermatological Society"
];

export const timeline = [
  {
    year: "1980s",
    title: "Medical foundation at JJM Davangere",
    text: "Completed MBBS and MD in Dermatology, Venereology, and Leprosy at Jagadguru Jayadeva Murugarajendra Medical College."
  },
  {
    year: "1990s",
    title: "Dermatology practice deepens",
    text: "Built long-term clinical experience across skin disease, venereology, leprosy care, and patient education."
  },
  {
    year: "2000s",
    title: "Surgical and laser dermatology focus",
    text: "Expanded expertise in CO2 laser surgery, scar care, benign lesion removal, vitiligo surgery, and dermatological procedures."
  },
  {
    year: "Research",
    title: "Academic contribution",
    text: "Published dermatology articles, presented papers internationally, and conducted studies on Interferons in Herpes and Psoriasis."
  },
  {
    year: "Today",
    title: "Consultant at Manipal Hospitals",
    text: "Consults at Manipal Hospitals, Malleshwaram with a reputation for accurate diagnosis, personal attention, and multilingual communication."
  }
];

export const treatments = [
  {
    slug: "co2-laser-surgery",
    title: "CO2 Laser Surgery",
    eyebrow: "Precision resurfacing and lesion care",
    summary:
      "Controlled laser-based procedures for selected benign lesions, surgical dermatology needs, scars, and resurfacing-led indications.",
    details:
      "CO2 laser treatment requires correct diagnosis, conservative planning, careful energy selection, and clear aftercare. Dr. Desai's approach is measured, indication-led, and focused on safety.",
    cues: ["Focused ablation", "Surgical precision", "Structured aftercare"],
    icon: Sparkles
  },
  {
    slug: "scar-keloid-care",
    title: "Hypertrophic Scar & Keloid Treatment",
    eyebrow: "Texture, raised scars, recurrence strategy",
    summary:
      "Scar plans for raised, thickened, or symptomatic scars using a clinical strategy that considers skin type, site, and recurrence risk.",
    details:
      "Keloids and hypertrophic scars need long-range planning rather than one aggressive intervention. Treatment may combine procedural, medical, and follow-up approaches.",
    cues: ["Texture mapping", "Recurrence planning", "Skin-type awareness"],
    icon: ShieldCheck
  },
  {
    slug: "vitiligo-surgery",
    title: "Vitiligo Surgery",
    eyebrow: "Selected stable vitiligo cases",
    summary:
      "Surgical dermatology support for carefully selected vitiligo cases after clinical evaluation and stability assessment.",
    details:
      "Vitiligo surgery is considered only when the clinical pattern, stability, and patient expectations align. Evaluation is essential before planning treatment.",
    cues: ["Stability assessment", "Surgical judgment", "Outcome counseling"],
    icon: UserRoundCheck
  },
  {
    slug: "pigmentation-treatment",
    title: "Pigmentation Treatment",
    eyebrow: "Melasma, uneven tone, post-inflammatory change",
    summary:
      "Diagnosis-led care for pigmentation concerns with prevention, treatment sequencing, and realistic maintenance planning.",
    details:
      "Pigmentation is influenced by skin type, inflammation, sun exposure, hormones, and prior product use. Treatment begins with identifying the driver.",
    cues: ["Cause mapping", "Barrier care", "Maintenance rhythm"],
    icon: Microscope
  },
  {
    slug: "acne-treatment",
    title: "Acne Treatment",
    eyebrow: "Inflammation, scarring risk, long-term control",
    summary:
      "Evidence-informed acne care that addresses active lesions, triggers, scarring risk, and sustainable routines.",
    details:
      "Acne treatment is planned by severity, age, scarring tendency, skin sensitivity, and lifestyle fit. The focus is consistency and prevention of lasting marks.",
    cues: ["Severity grading", "Scar prevention", "Routine design"],
    icon: Stethoscope
  },
  {
    slug: "skin-infections-rashes",
    title: "Skin Rashes & Infections",
    eyebrow: "Accurate diagnosis for fast relief",
    summary:
      "Evaluation and treatment for rashes, allergic patterns, fungal and bacterial infections, and recurring skin inflammation.",
    details:
      "Many skin conditions appear similar but require different treatment. Careful visual diagnosis and history-taking help avoid unnecessary medication cycles.",
    cues: ["Pattern recognition", "Targeted therapy", "Follow-up clarity"],
    icon: BookOpenText
  },
  {
    slug: "laser-hair-removal",
    title: "Laser Hair Removal",
    eyebrow: "Skin-safe reduction planning",
    summary:
      "Laser hair reduction consultation with attention to skin tone, hair type, device suitability, and interval planning.",
    details:
      "Good outcomes depend on choosing appropriate parameters, spacing sessions properly, and protecting the skin before and after treatment.",
    cues: ["Skin tone fit", "Session planning", "Comfort-first care"],
    icon: Sparkles
  },
  {
    slug: "benign-lesion-removal",
    title: "Benign Skin Lesion Removal",
    eyebrow: "Moles, tags, selected growths",
    summary:
      "Evaluation and removal options for selected benign lesions with attention to diagnosis, site, healing, and cosmetic result.",
    details:
      "A lesion should be identified before removal. The procedure route depends on the type, depth, location, and the need for histopathology.",
    cues: ["Diagnostic check", "Cosmetic planning", "Healing guidance"],
    icon: ShieldCheck
  }
];

export const laserScarHighlights = [
  "CO2 laser surgery",
  "Benign lesion removal",
  "Hypertrophic scar care",
  "Keloid treatment planning",
  "Vitiligo surgery evaluation",
  "Procedure-led dermatological surgery"
];

export const patientExperience = [
  {
    title: "Accurate diagnosis",
    text: "Patients value direct clinical clarity, practical treatment plans, and a low-noise explanation of what is happening with their skin."
  },
  {
    title: "Personal attention",
    text: "A calm consultation rhythm gives space for history, context, expectations, and patient comfort."
  },
  {
    title: "Multilingual care",
    text: "Consultations are accessible in English, Kannada, and Hindi for clearer communication across families and age groups."
  },
  {
    title: "Minimal waiting friction",
    text: "The consultation pathway is designed around clarity, fast-tracked services, and a respectful patient experience."
  }
];

export const testimonials = [
  {
    quote:
      "The consultation felt calm and exact. The diagnosis was explained in simple language and the treatment plan was practical.",
    name: "Patient feedback",
    context: "Skin infection consultation"
  },
  {
    quote:
      "The experience was reassuring. I appreciated the personal attention and the way every concern was heard.",
    name: "Patient feedback",
    context: "Pigmentation care"
  },
  {
    quote:
      "The process was efficient and clear, with minimal waiting and careful guidance after the procedure.",
    name: "Patient feedback",
    context: "Procedure follow-up"
  }
];

export const clinics = [
  {
    name: "Manipal Hospitals, Malleshwaram",
    type: "Primary consultation location",
    address:
      "5/2, 13th Cross Road, 8th Main Road, Malleshwaram, Bengaluru, Karnataka 560003",
    hours: "Monday to Saturday, 10:00 AM - 07:00 PM",
    mapUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Manipal+Hospital+Malleshwaram+5%2F2+13th+Cross+Road+8th+Main+Road+Malleshwaram+Bengaluru+560003",
    embedUrl:
      "https://www.google.com/maps?q=Manipal+Hospital+Malleshwaram+5%2F2+13th+Cross+Road+8th+Main+Road+Malleshwaram+Bengaluru+560003&output=embed",
    active: true,
    notes:
      "Primary consultation location for appointments, procedures, dermatology review, and follow-up care.",
    icon: CalendarDays
  },
  {
    name: "Fortis Hospital, Bannerghatta Road",
    type: "Associated hospital mention",
    address:
      "154/9, Bannerghatta Road, Opposite IIM-B, Sahyadri Layout, Panduranga Nagar, Bengaluru, Karnataka 560076",
    hours: "Please confirm current availability before visiting",
    mapUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Fortis+Hospital+Bannerghatta+Road+154%2F9+Bengaluru+560076",
    embedUrl:
      "https://www.google.com/maps?q=Fortis+Hospital+Bannerghatta+Road+154%2F9+Bengaluru+560076&output=embed",
    active: false,
    notes:
      "Listed as an associated hospital reference. Current consulting schedule should be verified before planning a visit.",
    icon: MapPin
  },
  {
    name: "St. Philomena's Hospital",
    type: "Associated hospital mention",
    address:
      "No. 4, Campbell Road, Vivek Nagar, Bengaluru, Karnataka 560047",
    hours: "Please confirm current availability before visiting",
    mapUrl:
      "https://www.google.com/maps/dir/?api=1&destination=St+Philomena%27s+Hospital+No+4+Campbell+Road+Vivek+Nagar+Bengaluru+560047",
    embedUrl:
      "https://www.google.com/maps?q=St+Philomena%27s+Hospital+No+4+Campbell+Road+Vivek+Nagar+Bengaluru+560047&output=embed",
    active: false,
    notes:
      "Listed as an associated hospital reference. Current consulting schedule should be verified before planning a visit.",
    icon: MapPin
  }
];

export const articles = [
  {
    slug: "understanding-co2-laser-skin-procedures",
    title: "Understanding CO2 Laser Skin Procedures",
    category: "Laser Dermatology",
    excerpt:
      "A measured guide to when CO2 laser treatment is considered, what recovery may involve, and why diagnosis matters first.",
    readTime: "5 min read",
    date: "2026-02-12",
    body: [
      "CO2 laser procedures are used in dermatology for selected resurfacing and surgical indications. The treatment is precise, but precision begins before the laser is used.",
      "A dermatologist evaluates the lesion, scar, skin type, healing tendency, medical history, and expected downtime before recommending a procedure.",
      "Aftercare matters. Sun protection, wound care, review visits, and realistic timelines help reduce avoidable irritation and support better healing."
    ]
  },
  {
    slug: "scar-recovery-and-realistic-expectations",
    title: "Scar Recovery and Realistic Expectations",
    category: "Scar Care",
    excerpt:
      "Scars are biological records of healing. Good treatment focuses on texture, thickness, symptoms, and long-term behavior.",
    readTime: "4 min read",
    date: "2026-01-18",
    body: [
      "Scar improvement is often gradual. The right plan depends on the type of scar, location, thickness, color, symptoms, and the patient's skin response.",
      "Keloids and hypertrophic scars can behave differently from flat marks. Some require recurrence planning and periodic review.",
      "The aim is not exaggerated perfection. The aim is a visible, medically sensible improvement with patient comfort and safety."
    ]
  },
  {
    slug: "pigmentation-needs-a-diagnosis-not-guesswork",
    title: "Pigmentation Needs a Diagnosis, Not Guesswork",
    category: "Pigmentation",
    excerpt:
      "Dark patches and uneven tone can come from multiple causes. Treatment works best when the cause is mapped first.",
    readTime: "4 min read",
    date: "2025-12-04",
    body: [
      "Pigmentation may be related to sun exposure, inflammation, hormonal influence, acne, friction, medication, or skin barrier disruption.",
      "Using strong products without diagnosis can irritate the skin and worsen post-inflammatory pigmentation.",
      "A dermatologist-led plan usually combines trigger reduction, skin barrier support, sun protection, and treatment sequencing."
    ]
  },
  {
    slug: "acne-science-beyond-quick-fixes",
    title: "Acne Science Beyond Quick Fixes",
    category: "Acne",
    excerpt:
      "Acne care should prevent new lesions, reduce inflammation, protect the skin barrier, and lower scarring risk.",
    readTime: "6 min read",
    date: "2025-11-21",
    body: [
      "Acne is influenced by oil production, follicular plugging, inflammation, bacteria, hormones, stress, and product use.",
      "A good treatment plan is tailored by severity and scarring risk. It should also be realistic enough for the patient to follow.",
      "Early treatment of inflammatory acne can reduce the chance of permanent marks and scars."
    ]
  },
  {
    slug: "vitiligo-surgery-selection-matters",
    title: "Why Case Selection Matters in Vitiligo Surgery",
    category: "Vitiligo",
    excerpt:
      "Surgery can be considered for selected stable vitiligo cases, but clinical judgment is central to planning.",
    readTime: "5 min read",
    date: "2025-10-10",
    body: [
      "Vitiligo surgery is not the first step for every patient. Stability, distribution, age, site, and medical history guide decision-making.",
      "Expectations should be discussed clearly before planning any procedure.",
      "Follow-up care and protection of treated areas are essential parts of the outcome."
    ]
  },
  {
    slug: "preventive-dermatology-for-bangalore-skin",
    title: "Preventive Dermatology for Bangalore Skin",
    category: "Preventive Care",
    excerpt:
      "Climate, pollution, sun exposure, and product habits all influence skin health. Prevention is often the most elegant treatment.",
    readTime: "3 min read",
    date: "2025-09-02",
    body: [
      "Preventive dermatology begins with identifying the skin's pattern: dryness, oiliness, sensitivity, pigmentation tendency, acne tendency, or recurring infections.",
      "Simple habits such as sunscreen, gentle cleansing, barrier repair, and timely treatment of rashes can prevent many chronic issues.",
      "A dermatologist can help simplify routines so patients avoid unnecessary products and irritation."
    ]
  }
];

export const faqs = [
  {
    question: "What conditions does Dr. Desai treat?",
    answer:
      "Dr. Desai treats acne, pigmentation, rashes, skin infections, benign skin lesions, scars, keloids, vitiligo-related concerns, laser hair removal needs, and dermatological surgery cases."
  },
  {
    question: "Is laser scar treatment painful?",
    answer:
      "Comfort depends on the procedure type, site, and individual sensitivity. Local anesthesia or comfort measures may be used where appropriate. The expected sensation and recovery are discussed before treatment."
  },
  {
    question: "How long is recovery after CO2 laser treatment?",
    answer:
      "Recovery varies by depth, area treated, skin type, and the indication. Some procedures need only short downtime, while deeper resurfacing or surgical work can require a more structured healing period."
  },
  {
    question: "What languages are supported during consultation?",
    answer:
      "Consultations are available in English, Kannada, and Hindi, helping patients and family members communicate clearly."
  },
  {
    question: "What is the consultation process?",
    answer:
      "The consultation usually includes clinical history, skin examination, diagnosis explanation, treatment options, expected timeline, and follow-up guidance."
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Use the appointment form on this website or contact Manipal Hospitals, Malleshwaram directly. Consultation hours are Monday to Saturday, 10:00 AM to 07:00 PM."
  }
];

export const appointmentReasons = [
  "CO2 laser consultation",
  "Scar or keloid treatment",
  "Vitiligo surgery evaluation",
  "Pigmentation concern",
  "Acne treatment",
  "Skin rash or infection",
  "Benign lesion removal",
  "General dermatology consultation"
];

export const bookingSteps = [
  {
    title: "Choose concern",
    text: "Select the dermatology concern and preferred consultation window.",
    icon: Stethoscope
  },
  {
    title: "Clinical review",
    text: "The consultation focuses on diagnosis, history, and treatment clarity.",
    icon: Microscope
  },
  {
    title: "Plan and follow-up",
    text: "Receive a practical treatment plan and next-step guidance.",
    icon: Timer
  }
];
