/**
 * Homepage copy. Edit text here; components only handle layout.
 * Anything marked PLACEHOLDER is listed in PLACEHOLDERS.md.
 */

export type Heading = {
  eyebrow: string;
  /** Rendered before the highlighted words (or after, when highlightFirst is true). */
  lead: string;
  /** Rendered in violet. Keep it to a few words. */
  highlight?: string;
  highlightFirst?: boolean;
  intro?: string;
};

export type ServiceCard = {
  slug: string; // must match a slug in content/services.ts
  title: string;
  text: string;
  image: { src: string; alt: string };
};

export const hero = {
  // Big centred statement over the full-screen image. Last line renders in violet.
  lines: ["Smarter property", "marketing"],
  highlight: "starts here.",
  image: {
    src: "/assets/hero-city-night.jpg",
    alt: "Night skyline of a modern city with purple light reflecting on the water",
  },
};

/* ---------- Intro (under the hero) ---------- */

export const intro = {
  kicker: "Where strategy meets connection in property marketing",
  title: {
    highlight: "A performance-led property marketing agency",
    lead: "connecting UAE real estate with the right buyers",
  },
  // The part between [ ] renders in violet.
  text: "Property is personal. Performance should be precise. PropNexus Global brings market understanding, digital strategy and disciplined campaign execution together, so developers, brokerages and brokers reach [high-intent audiences, not just more traffic]. Every campaign has clear targets, transparent reporting and one goal: qualified demand.",
  cta: { label: "Discover more", href: "/about" },
};

/* ---------- 01 Brand & presence (full-width image cards) ---------- */

export const brandingBlock: Heading & { cards: ServiceCard[]; cta: string } = {
  eyebrow: "Brand & presence",
  highlight: "Real estate branding",
  lead: "that defines market presence",
  highlightFirst: true,
  cta: "Let's connect",
  cards: [
    {
      slug: "branding",
      title: "Brand Identity Development",
      text: "Naming, identity, tone and launch toolkits built on market insight. Each development gets a clear story buyers remember and brokers can sell.",
      image: {
        src: "/assets/placeholders/placeholder-branding.jpg",
        alt: "Illuminated residential tower at night",
      },
    },
    {
      slug: "real-estate-pr",
      title: "Real Estate PR",
      text: "Media relations, thought leadership and reputation management that make your brand the credible choice in a crowded market.",
      image: {
        src: "/assets/placeholders/placeholder-real-estate-pr.jpg",
        alt: "Waterfront skyline at dusk",
      },
    },
    {
      slug: "event-marketing",
      title: "Event Marketing",
      text: "Launch events, roadshows and exhibitions planned around one goal: capturing and following up every serious enquiry.",
      image: {
        src: "/assets/placeholders/placeholder-event-marketing.jpg",
        alt: "Stage lights over an audience at a property launch event",
      },
    },
    {
      slug: "cgi-animation",
      title: "CGI & Animation",
      text: "Photoreal renders, walkthroughs and motion pieces that let buyers experience off-plan homes in detail, long before handover.",
      image: {
        src: "/assets/placeholders/placeholder-cgi-animation.jpg",
        alt: "3D model of residential towers",
      },
    },
    {
      slug: "out-of-home-advertising",
      title: "Out-of-Home Advertising",
      text: "Billboards, airport and mall placements chosen with footfall and audience data, then linked to digital retargeting for lasting recall.",
      image: {
        src: "/assets/placeholders/placeholder-out-of-home.jpg",
        alt: "Large illuminated billboard above a city skyline",
      },
    },
  ],
};

/* ---------- 02 Performance (full-width image cards) ---------- */

export const performanceBlock: Heading & { cards: ServiceCard[]; cta: string } = {
  eyebrow: "Performance",
  highlight: "Property marketing services",
  lead: "engineered for performance",
  highlightFirst: true,
  cta: "Let's connect",
  cards: [
    {
      slug: "social-media-marketing",
      title: "Social Media Marketing",
      text: "Content, community and paid social for Instagram, TikTok, LinkedIn and Snapchat, planned around the buyers each project is for.",
      image: {
        src: "/assets/placeholders/placeholder-social-media.jpg",
        alt: "Phone showing social engagement against a city at night",
      },
    },
    {
      slug: "performance-marketing",
      title: "Performance Marketing",
      text: "Full-funnel campaigns measured on qualified leads, cost per lead and sales, not clicks. Weekly reporting in plain language.",
      image: {
        src: "/assets/placeholders/placeholder-performance-marketing.jpg",
        alt: "Analytics dashboard glowing on a laptop at night",
      },
    },
    {
      slug: "lead-generation",
      title: "Lead Generation",
      text: "Landing pages, forms and verification flows that filter out time-wasters before they reach your sales team.",
      image: {
        src: "/assets/placeholders/placeholder-lead-generation.jpg",
        alt: "City light trails converging towards a tower",
      },
    },
    {
      slug: "paid-media-advertising",
      title: "Paid Media Advertising",
      text: "Google, Meta and programmatic buying with audiences tuned to UAE and international property investors.",
      image: {
        src: "/assets/placeholders/placeholder-paid-media.jpg",
        alt: "Digital screens lighting up a street at night",
      },
    },
    {
      slug: "real-estate-seo",
      title: "Real Estate SEO / AI SEO",
      text: "Rank for the searches buyers make on Google, and appear in the answers AI assistants give.",
      image: {
        src: "/assets/placeholders/placeholder-seo.jpg",
        alt: "Aerial view of a city grid at night",
      },
    },
    {
      slug: "ai-marketing",
      title: "AI Marketing",
      text: "Predictive audiences, automated creative testing and lead scoring that put budget where it converts.",
      image: {
        src: "/assets/placeholders/placeholder-ai-marketing.jpg",
        alt: "Network of connected light nodes",
      },
    },
  ],
};

/* ---------- 03 Process + stats ---------- */

export const processBlock: Heading & {
  steps: { title: string; text: string }[];
  stats: { value: number; prefix?: string; suffix?: string; label: string }[];
  statsNote: string;
} = {
  eyebrow: "How we work",
  lead: "A clear process.",
  highlight: "Measurable outcomes.",
  intro:
    "No black boxes. You see the plan, the targets and the numbers at every stage, and you always know what we are doing next.",
  steps: [
    {
      title: "Strategy",
      text: "We study your project, buyers and competitors, then agree targets for leads, cost and quality.",
    },
    {
      title: "Targeting",
      text: "We define the high-intent audiences and channels most likely to buy, locally and abroad.",
    },
    {
      title: "Campaigns",
      text: "Creative, media and landing pages go live, with tracking set up before the first dirham is spent.",
    },
    {
      title: "Results",
      text: "We report what worked, cut what didn't and scale the winners. Every week, in plain language.",
    },
  ],
  // PLACEHOLDER: replace with real, verifiable figures before launch.
  stats: [
    { value: 120, suffix: "+", label: "Property campaigns launched" },
    { value: 45, suffix: "k+", label: "Qualified leads generated" },
    { value: 38, suffix: "%", label: "Average reduction in cost per lead" },
    { value: 12, label: "Markets reached" },
  ],
  statsNote: "Placeholder figures, to be replaced with verified client data.",
};

/* ---------- 04 Portfolio teaser ---------- */

// PLACEHOLDER: project names, clients and results are examples only.
export const portfolioBlock: Heading & {
  cta: { label: string; href: string };
  projects: {
    title: string;
    category: string;
    location: string;
    result: string;
    image: { src: string; alt: string };
  }[];
} = {
  eyebrow: "Portfolio",
  lead: "Work that moves",
  highlight: "property.",
  intro: "A selection of launches and always-on campaigns for developers and brokerages.",
  cta: { label: "View all work", href: "/portfolio" },
  projects: [
    {
      title: "Waterfront residences launch",
      category: "Branding · Performance",
      location: "Dubai",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-1.jpg",
        alt: "Waterfront skyline at night",
      },
    },
    {
      title: "Master community lead programme",
      category: "Lead Generation",
      location: "Abu Dhabi",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-2.jpg",
        alt: "Aerial view of a city grid at night",
      },
    },
    {
      title: "Signature tower off-plan sales",
      category: "Paid Media · CGI",
      location: "Dubai",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-3.jpg",
        alt: "Tall tower lit at night",
      },
    },
    {
      title: "Brokerage brand refresh",
      category: "Branding · Social",
      location: "Dubai",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-4.jpg",
        alt: "City skyline under a violet sky",
      },
    },
    {
      title: "Investor roadshow campaign",
      category: "Events · PR",
      location: "International",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-5.jpg",
        alt: "3D model of residential buildings",
      },
    },
    {
      title: "Organic search growth",
      category: "SEO / AI SEO",
      location: "Sharjah",
      result: "Project result placeholder",
      image: {
        src: "/assets/placeholders/placeholder-project-6.jpg",
        alt: "Aerial city blocks at night",
      },
    },
  ],
};

/* ---------- 05 Testimonials + client logos ---------- */

// PLACEHOLDER: every quote, name and logo here must be replaced with real, approved client content.
export const testimonialsBlock: Heading & {
  items: { quote: string; name: string; role: string }[];
  logosTitle: string;
  logos: string[];
} = {
  eyebrow: "Client voices",
  lead: "Trusted by property",
  highlight: "teams.",
  items: [
    {
      quote:
        "Placeholder testimonial. A short quote from a developer about lead quality and how clearly results were reported.",
      name: "Client name",
      role: "Sales Director, Developer",
    },
    {
      quote:
        "Placeholder testimonial. A short quote from a brokerage about cost per lead and the speed of the team.",
      name: "Client name",
      role: "Founder, Brokerage",
    },
    {
      quote:
        "Placeholder testimonial. A short quote from a broker about steady, qualified enquiries every week.",
      name: "Client name",
      role: "Independent Broker",
    },
  ],
  logosTitle: "Brands we work with",
  logos: ["Client logo", "Client logo", "Client logo", "Client logo", "Client logo", "Client logo"],
};

/* ---------- 06 Contact ---------- */

export const contactBlock: Heading & {
  points: string[];
  categories: string[];
  consent: { before: string; linkLabel: string; after: string };
  submit: string;
  success: { title: string; text: string };
  error: string;
} = {
  eyebrow: "Contact",
  lead: "Discuss your",
  highlight: "vision.",
  intro:
    "Tell us about your project and goals. A strategist will reply within one working day with clear next steps.",
  points: [
    "A free review of your current campaigns",
    "Clear targets before any spend",
    "No long lock-in contracts",
  ],
  categories: ["Brokerage Firm", "Freelance Broker", "Real Estate Developer", "Others"],
  consent: {
    before: "By submitting this form you agree to our ",
    linkLabel: "Privacy Policy",
    after: " and to be contacted about your enquiry.",
  },
  submit: "Start a conversation",
  success: {
    title: "Thank you. We'll be in touch.",
    text: "Your message has reached our team. Expect a reply within one working day.",
  },
  error: "Something went wrong sending your message. Please try again, or email us directly.",
};

/* ---------- 08 Newsletter ---------- */

export const newsletterBlock = {
  eyebrow: "Newsletter",
  title: "Stay connected",
  text: "Monthly insights on property branding, performance and digital marketing in the UAE.",
  placeholder: "Email address",
  submit: "Subscribe",
  consent:
    "By subscribing you agree to receive emails from PropNexus Global. Unsubscribe at any time.",
  success: "You're subscribed. Look out for the next issue.",
  error: "We couldn't subscribe you. Please check the address and try again.",
};
