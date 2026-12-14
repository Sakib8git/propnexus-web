import { site } from "@/content/site";

/** JSON-LD for the organisation, rendered once in the root layout. */
export function organizationJsonLd() {
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/assets/propnexus-logo-purple.png`,
        slogan: site.taglines[0],
        description: site.description,
        email: contact.email,
        telephone: contact.phone,
        sameAs: site.socials.map((s) => s.href),
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${site.url}/#localbusiness`,
        name: site.name,
        url: site.url,
        image: `${site.url}/assets/hero-city-night.jpg`,
        email: contact.email,
        telephone: contact.phone,
        areaServed: { "@type": "Country", name: contact.address.country },
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.address.street,
          addressLocality: contact.address.city,
          addressCountry: contact.address.countryCode,
        },
        parentOrganization: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}

/** Safe JSON for <script type="application/ld+json"> (escapes "<"). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
