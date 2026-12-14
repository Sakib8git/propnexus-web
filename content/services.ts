/**
 * Single source of truth for services.
 * Nav mega menu, footer, services overview and /services/[slug] pages all read from here.
 * Add or remove a service by adding or removing one object.
 *
 * `icon` is a key from components/ui/ServiceIcon.tsx.
 * `group` decides which homepage block shows the service ("branding" rows or "performance" cards).
 */

export type ServiceIconKey =
  | "branding"
  | "performance"
  | "leads"
  | "social"
  | "paid"
  | "seo"
  | "ai"
  | "cgi"
  | "ooh"
  | "events"
  | "pr";

export type Service = {
  slug: string;
  title: string;
  /** One line used in menus and cards. */
  short: string;
  icon: ServiceIconKey;
  group: "branding" | "performance";
};

export const services: Service[] = [
  {
    slug: "branding",
    title: "Branding",
    short: "Identities that give developments a clear, ownable market position.",
    icon: "branding",
    group: "branding",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Campaigns measured on qualified leads, cost per lead and sales.",
    icon: "performance",
    group: "performance",
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    short: "Steady pipelines of verified, high-intent buyers and investors.",
    icon: "leads",
    group: "performance",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Content and community that keep projects visible and trusted.",
    icon: "social",
    group: "performance",
  },
  {
    slug: "paid-media-advertising",
    title: "Paid Media Advertising",
    short: "Meta, Google and programmatic buying, tuned for property demand.",
    icon: "paid",
    group: "performance",
  },
  {
    slug: "real-estate-seo",
    title: "Real Estate SEO / AI SEO",
    short: "Organic and AI-search visibility for the searches buyers make.",
    icon: "seo",
    group: "performance",
  },
  {
    slug: "ai-marketing",
    title: "AI Marketing",
    short: "Smarter targeting, creative testing and lead scoring with AI.",
    icon: "ai",
    group: "performance",
  },
  {
    slug: "cgi-animation",
    title: "CGI & Animation",
    short: "Photoreal renders and walkthroughs that sell before handover.",
    icon: "cgi",
    group: "branding",
  },
  {
    slug: "out-of-home-advertising",
    title: "Out-of-Home Advertising",
    short: "Billboards and placements where premium audiences move.",
    icon: "ooh",
    group: "branding",
  },
  {
    slug: "event-marketing",
    title: "Event Marketing",
    short: "Launches, roadshows and exhibitions that convert footfall.",
    icon: "events",
    group: "branding",
  },
  {
    slug: "real-estate-pr",
    title: "Real Estate PR",
    short: "Earned media and reputation that build buyer confidence.",
    icon: "pr",
    group: "branding",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
