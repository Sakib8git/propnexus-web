/**
 * Global site settings: brand, contact details, socials and navigation.
 * Every value marked PLACEHOLDER is listed in PLACEHOLDERS.md and needs real client data.
 */

export const site = {
  name: "PropNexus Global",
  shortName: "PropNexus",
  url: "https://propnexusglobal.com", // PLACEHOLDER: confirm production domain
  essence: "Connected property growth.",
  taglines: ["Clear strategy. Better connections.", "The future is connected."],
  description:
    "PropNexus Global connects property brands with high-intent audiences through intelligent, accountable marketing: strategy, targeting and measurable results across the UAE.",
  mission:
    "Connect property brands with high-intent audiences through intelligent, accountable marketing.",
  vision:
    "Become a trusted growth partner for real-estate businesses seeking clarity, quality and scale.",

  contact: {
    email: "hello@propnexusglobal.com", // from brand guide; confirm
    phone: "+971 00 000 0000", // PLACEHOLDER
    phoneHref: "tel:+971000000000", // PLACEHOLDER
    whatsapp: "971000000000", // PLACEHOLDER: digits only, used for wa.me link
    address: {
      street: "Office 000, Business Bay", // PLACEHOLDER
      city: "Dubai",
      country: "United Arab Emirates",
      countryCode: "AE",
    },
    mapUrl: "https://maps.google.com/?q=Business+Bay+Dubai", // PLACEHOLDER
  },

  socials: [
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" }, // PLACEHOLDER URLs
    { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
    { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  ],
} as const;

export type SocialIcon = (typeof site.socials)[number]["icon"];

export type NavItem = {
  label: string;
  href: string;
  /** When true, the Services mega menu opens from this item. */
  mega?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = { label: "Get in touch", href: "/contact" };

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const cookieBanner = {
  title: "Cookies",
  // PLACEHOLDER: align with the final Privacy Policy and the tools actually used.
  text: "We use cookies to keep this site working, understand how it is used and measure our campaigns. Choose what you allow; you can change it any time under “Cookie settings” at the bottom of every page.",
};

export const footer = {
  blurb:
    "Performance-led property marketing for developers, brokerages and brokers across the UAE.",
  copyright: `© ${new Date().getFullYear()} PropNexus Global. All rights reserved.`,
  signOff: "Clear strategy. Better connections.",
  cookieSettingsLabel: "Cookie settings",
};
