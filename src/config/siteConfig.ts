/**
 * Single configuration file for all gym text, images, and contact details.
 * Leave any contact value in square brackets (e.g. "[ADDRESS]") to hide it from the page.
 */

export const RAW_DETAILS = {
  name: "[GYM NAME]",
  area: "[AREA]",
  stateCountry: "Manipur, India",
  address: "[ADDRESS]",
  hours: "[HOURS]",
  phone: "[PHONE NUMBER]",
  instagram: "[INSTAGRAM LINK]",
};

function cleanValue(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    return null;
  }
  return trimmed;
}

const resolvedName = cleanValue(RAW_DETAILS.name) ?? "IRONWOOD FITNESS";
const resolvedArea = cleanValue(RAW_DETAILS.area);
const resolvedAddress = cleanValue(RAW_DETAILS.address);
const resolvedHours = cleanValue(RAW_DETAILS.hours);
const resolvedPhone = cleanValue(RAW_DETAILS.phone);
const resolvedInstagram = cleanValue(RAW_DETAILS.instagram);

export const SITE_CONFIG = {
  brand: {
    name: resolvedName,
    areaLabel: resolvedArea
      ? `${resolvedArea}, ${RAW_DETAILS.stateCountry}`
      : "Manipur",
    fullLocationLine: resolvedArea
      ? `${resolvedArea}, ${RAW_DETAILS.stateCountry}`
      : RAW_DETAILS.stateCountry,
  },
  contact: {
    address: resolvedAddress,
    hours: resolvedHours,
    phone: resolvedPhone,
    instagram: resolvedInstagram,
    mapsEmbedUrl: resolvedAddress
      ? `https://www.google.com/maps?q=${encodeURIComponent(
          `${resolvedAddress}, ${resolvedArea ?? ""} ${RAW_DETAILS.stateCountry}`
        )}&output=embed`
      : null,
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Facilities", href: "#facilities" },
    { label: "Plans", href: "#plans" },
    { label: "Trial", href: "#trial" },
  ],
  hero: {
    kicker: resolvedArea ? `${resolvedArea}, Manipur` : "Manipur",
    headline: "Stronger Starts Here",
    subtext:
      "A quiet, well-equipped strength and conditioning club built for steady, lasting progress.",
    primaryCta: "Book Free Trial",
    secondaryCta: "View Plans",
    image: "/src/assets/images/hero_gym_floor_1798044494911.jpg",
    imageAlt:
      "Dimly lit boutique strength gym floor with matte black power racks and dark timber walls",
  },
  highlights: [
    {
      label: "Coaching",
      detail: "On-floor guidance focused on clean movement and safe progression.",
    },
    {
      label: "Equipment",
      detail: "Calibrated racks, free weights, kettlebells, and dedicated turf.",
    },
    {
      label: "Programs",
      detail: "Structured plans covering strength, fat loss, cardio, and mobility.",
    },
    {
      label: "Free Trial",
      detail: "Walk through a coached first session before choosing a plan.",
    },
  ],
  about: {
    kicker: "Our Approach",
    heading: "Training Without the Noise",
    quote:
      "Consistency beats spectacle. We keep the floor calm, the lighting low, and the focus squarely on the work in front of you.",
    paragraphs: [
      `At ${resolvedName}, every session is built around fundamentals that hold up over time: sound barbell mechanics, balanced conditioning, and realistic recovery.`,
      "Whether you are stepping under a bar for the first time or rebuilding a disciplined routine, our floor is laid out so you can train with space, clear direction, and zero clutter.",
    ],
    pillars: [
      { title: "Intentional Layout", text: "Wide rack spacing and dedicated lifting platforms." },
      { title: "Progressive Structure", text: "Sessions sequenced so effort builds cleanly week to week." },
      { title: "Unhurried Atmosphere", text: "Dim warm lighting and music kept at a steady, low level." },
    ],
    image: "/src/assets/images/about_athlete_chalk_1798044493202.jpg",
    imageAlt:
      "Athlete dusting chalk on his hands beside a barbell inside the dim gym floor",
  },
  programs: {
    kicker: "Programs",
    heading: "Five Ways to Train",
    intro:
      "Each discipline follows a clear training structure, scaled to your current strength, schedule, and recovery.",
    items: [
      {
        id: "strength",
        index: "01",
        name: "Strength",
        summary: "Progressive barbell and dumbbell work built around core compound lifts.",
        description:
          "Centered on squats, hinges, presses, and controlled pulls. We track form first, then add load gradually so strength carries over cleanly into everyday life.",
        focus: "Barbell mechanics · Progressive overload · Joint stability",
        scheduleNote: "Recommended 3 to 4 sessions weekly",
        image: "/src/assets/images/facility_free_weights_1798044496137.jpg",
        imageAlt: "Rows of matte black dumbbells and benches in the free weights zone",
      },
      {
        id: "weight-loss",
        index: "02",
        name: "Weight Loss",
        summary: "Sustainable body composition training combining resistance work and metabolic conditioning.",
        description:
          "Rather than exhausting random circuits, sessions pair full-body strength blocks with measured conditioning intervals to preserve muscle while lowering body fat.",
        focus: "Full-body resistance · Sustainable pacing · Habit consistency",
        scheduleNote: "Recommended 3 to 5 sessions weekly",
        image: "/src/assets/images/facility_functional_1798044495776.jpg",
        imageAlt: "Woman performing a controlled overhead kettlebell press",
      },
      {
        id: "cardio",
        index: "03",
        name: "Cardio",
        summary: "Dedicated aerobic base building and interval work on rowers and air bikes.",
        description:
          "Work across steady endurance zones and short, sharp intervals to raise stamina, speed recovery between strength sets, and keep energy even throughout the day.",
        focus: "Aerobic base · Row & bike intervals · Recovery capacity",
        scheduleNote: "Recommended 2 to 4 sessions weekly",
        image: "/src/assets/images/facility_conditioning_1798044495976.jpg",
        imageAlt: "Rowing machines and air bikes arranged in the dim conditioning lane",
      },
      {
        id: "functional-training",
        index: "04",
        name: "Functional Training",
        summary: "Multi-planar kettlebell, carry, and mobility work for resilient movement.",
        description:
          "Builds balance, rotational control, and grip strength using kettlebells, loaded carries, and bodyweight drills that support posture and daily physical demand.",
        focus: "Kettlebell work · Loaded carries · Core & mobility",
        scheduleNote: "Recommended 2 to 4 sessions weekly",
        image: "/src/assets/images/facility_functional_1798044495776.jpg",
        imageAlt: "Functional kettlebell training under warm side lighting",
      },
      {
        id: "personal-training",
        index: "05",
        name: "Personal Training",
        summary: "One-to-one coaching tailored around your starting point, goals, and calendar.",
        description:
          "Direct oversight through every warm-up, working set, and cooldown. Ideal when you want faster technical mastery, accountability, or a plan built around past injuries.",
        focus: "Individual programming · Live form cues · Flexible pacing",
        scheduleNote: "Scheduled by appointment",
        image: "/src/assets/images/facility_coaching_1798044495277.jpg",
        imageAlt: "Coach guiding an athlete through a barbell deadlift setup",
      },
    ],
  },
  facilities: {
    kicker: "Facilities",
    heading: "Inside the Floor",
    intro:
      "Every corner is organised by purpose—free weights, lifting platforms, conditioning lane, and open functional space.",
    items: [
      {
        id: "racks",
        title: "Power Racks & Platforms",
        caption: "Steel half-racks, Olympic bars, and cast-iron plates spaced for unhurried lifting.",
        zone: "Main Strength Bay",
        image: "/src/assets/images/hero_gym_floor_1798044494911.jpg",
        imageAlt: "Steel power racks lined along a dark walnut wall on the strength floor",
        layout: "wide",
      },
      {
        id: "functional",
        title: "Functional & Kettlebell Zone",
        caption: "Open matte floor with cast kettlebells and space for carries, presses, and mobility.",
        zone: "Movement Area",
        image: "/src/assets/images/facility_functional_1798044495776.jpg",
        imageAlt: "Athlete pressing a kettlebell overhead in the functional training area",
        layout: "tall",
      },
      {
        id: "conditioning",
        title: "Conditioning Lane",
        caption: "Rowers and air bikes set under quiet linear lighting for aerobic and interval blocks.",
        zone: "Endurance Wing",
        image: "/src/assets/images/facility_conditioning_1798044495976.jpg",
        imageAlt: "Rowing machines and air bikes along a textured plaster wall",
        layout: "standard",
      },
      {
        id: "dumbbells",
        title: "Free-Weights Wall",
        caption: "Full run of matte urethane dumbbells paired with heavy-duty flat and incline benches.",
        zone: "Dumbbell Gallery",
        image: "/src/assets/images/facility_free_weights_1798044496137.jpg",
        imageAlt: "Urethane dumbbell rack and benches lit by warm overhead spotlights",
        layout: "wide-secondary",
      },
      {
        id: "coaching-bay",
        title: "One-to-One Coaching Platform",
        caption: "Dedicated oak lifting platform for technique work, assessments, and personal sessions.",
        zone: "Coaching Bay",
        image: "/src/assets/images/facility_coaching_1798044495277.jpg",
        imageAlt: "Strength coach observing an athlete setting up a deadlift on an oak platform",
        layout: "standard",
      },
    ],
  },
  coaching: {
    kicker: "Coaching Team",
    heading: "Guided by Speciality",
    intro:
      "Our floor is staffed by focused coaches, each responsible for a distinct layer of your training so nothing falls through the cracks.",
    roles: [
      {
        index: "01",
        speciality: "Strength Coach",
        focus: "Compound lifting, barbell setup, and long-term load progression.",
        responsibilities: [
          "Squat, hinge, press, and pull mechanics",
          "Tempo and bracing control under weight",
          "Measured progression week to week",
        ],
      },
      {
        index: "02",
        speciality: "Conditioning Coach",
        focus: "Energy systems, stamina building, and recovery between hard efforts.",
        responsibilities: [
          "Steady aerobic base sessions on bike and rower",
          "Structured interval work without burnout",
          "Pacing guidance tailored to daily readiness",
        ],
      },
      {
        index: "03",
        speciality: "Personal Trainer",
        focus: "Dedicated one-to-one planning built around your body and schedule.",
        responsibilities: [
          "Initial movement screening and goal mapping",
          "Adapted plans for busy weeks or past niggles",
          "Consistent check-ins and form feedback",
        ],
      },
    ],
  },
  plans: {
    kicker: "Membership Plans",
    heading: "Simple, Flexible Tiers",
    intro:
      "Choose a commitment length that fits your routine. Reach out on WhatsApp for current fee details and available start dates.",
    items: [
      {
        id: "monthly",
        name: "Monthly",
        duration: "1 Month Access",
        highlight: false,
        tagline: "A straightforward start for short-term blocks or testing your schedule.",
        includes: [
          "Full access to strength, dumbbell, and conditioning zones",
          "Introductory floor walkthrough on day one",
          "Guidance on program selection for your goal",
          "Option to upgrade to Quarterly or Yearly anytime",
        ],
      },
      {
        id: "quarterly",
        name: "Quarterly",
        duration: "3 Months Access",
        highlight: true,
        badge: "Most Balanced",
        tagline: "Long enough to build rhythm, refine technique, and see steady physical change.",
        includes: [
          "Full access to all training zones and equipment",
          "Initial movement check and structured training outline",
          "Mid-cycle progress review with a floor coach",
          "Priority booking for personal training slots",
        ],
      },
      {
        id: "yearly",
        name: "Yearly",
        duration: "12 Months Access",
        highlight: false,
        tagline: "Built for members who treat training as a permanent part of their week.",
        includes: [
          "Uninterrupted full-floor access all year",
          "Seasonal program adjustments aligned to your goals",
          "Periodic technique check-ins with our coaches",
          "Most cost-effective monthly equivalent",
        ],
      },
    ],
  },
  bmi: {
    kicker: "Body Mass Index",
    heading: "Quick Baseline Check",
    intro:
      "Use this simple screening calculator to note a general starting reference before your trial session. It does not account for muscle mass or frame—use it alongside a coach's assessment.",
  },
  firstWeek: {
    kicker: "Your First Week",
    heading: "How New Members Start",
    intro:
      "Walking into a new gym should feel clear from minute one. Here is what your first seven days look like.",
    steps: [
      {
        step: "01",
        timing: "Day 1",
        title: "Floor Walk & Assessment",
        description:
          "Meet a coach, tour the floor, talk through your goals and training background, and move through a calm introductory session.",
      },
      {
        step: "02",
        timing: "Days 2 to 4",
        title: "Guided Foundation Sessions",
        description:
          "Practise core movement patterns at manageable loads so you leave confident on every rack, bench, kettlebell, and cardio machine.",
      },
      {
        step: "03",
        timing: "Day 7",
        title: "Routine & Plan Check-In",
        description:
          "Review how your body responded, adjust weekly frequency to fit your work or study hours, and lock in your ongoing membership plan.",
      },
    ],
  },
  trialForm: {
    kicker: "Free Trial",
    heading: "Book Your First Session",
    intro:
      "Share a few quick details below. Submitting opens WhatsApp with your message pre-filled so we can confirm a time right away.",
    goals: [
      "Strength & Muscle",
      "Weight Loss & Conditioning",
      "Cardio & Stamina",
      "Functional Movement",
      "Personal Training",
    ],
    times: [
      "Early Morning (6:00 – 8:30 AM)",
      "Late Morning (8:30 – 11:30 AM)",
      "Afternoon (2:00 – 5:00 PM)",
      "Evening (5:00 – 8:30 PM)",
    ],
  },
};

/**
 * Builds a WhatsApp link with a pre-filled message.
 * When no valid phone number is configured, omits the recipient so WhatsApp
 * opens with the message ready to send to the gym's number.
 */
export function buildWhatsAppUrl(message: string): string {
  const encodedText = encodeURIComponent(message);
  if (SITE_CONFIG.contact.phone) {
    const digits = SITE_CONFIG.contact.phone.replace(/\D/g, "");
    if (digits.length >= 7) {
      return `https://wa.me/${digits}?text=${encodedText}`;
    }
  }
  return `https://wa.me/?text=${encodedText}`;
}
