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
    <section aria-labelledby="faq-title" className="pt-4 pb-24 lg:pb-32">
      <div className="container-site max-w-5xl">
        <SectionHeading heading={faqBlock} index={7} id="faq-title" />
        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <Accordion items={faqs} />
        </Reveal>
        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="text-white/60">Still have a question?</p>
          <ButtonLink href="/contact" variant="outline-light" arrow className="mt-4">
            Get in touch
          </ButtonLink>
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
    </section>
  );
}
