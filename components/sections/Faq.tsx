import { faqBlock, faqs } from "@/content/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { jsonLdString } from "@/lib/seo";
import { Accordion } from "./Accordion";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section aria-labelledby="faq-title" className="bg-cloud-white pt-12 pb-24 lg:pb-32">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading heading={faqBlock} index={7} id="faq-title" />
          <Reveal delay={0.1} className="mt-8">
            <p className="text-midnight-ink/70">Still have a question?</p>
            <ButtonLink href="/contact" variant="outline" arrow className="mt-4">
              Get in touch
            </ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion items={faqs} />
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
    </section>
  );
}
