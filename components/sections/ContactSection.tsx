import { contactBlock } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { WaveBanner } from "@/components/graphics/WaveBanner";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative scroll-mt-20 overflow-hidden pt-24 pb-12 text-white lg:pt-32 lg:pb-16"
    >
      <div
        aria-hidden
        className="absolute top-20 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-nexus-purple/25 blur-[160px]"
      />
      <div className="container-site relative max-w-5xl">
        <SectionHeading heading={contactBlock} index={6} id="contact-title" />
        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <ContactForm />
        </Reveal>
        <Reveal delay={0.1} className="mt-16 lg:mt-20">
          <WaveBanner />
        </Reveal>
      </div>
    </section>
  );
}
