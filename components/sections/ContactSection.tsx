import { Check, Mail, Phone } from "lucide-react";
import { contactBlock } from "@/content/home";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { NodePattern } from "@/components/graphics/NodePattern";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative overflow-hidden bg-midnight-ink py-24 text-white lg:py-32"
    >
      <div
        aria-hidden
        className="absolute -top-40 -left-40 size-[560px] rounded-full bg-nexus-purple/40 blur-[150px]"
      />
      <div className="container-site relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <SectionHeading heading={contactBlock} index={6} id="contact-title" tone="dark" />
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-4">
              {contactBlock.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/80">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-signal-violet/30 text-violet-glow">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-12 space-y-3 border-t border-white/10 pt-8 text-sm">
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-center gap-3 text-white/70 hover:text-white"
              >
                <Mail aria-hidden className="size-4 text-violet-glow" /> {site.contact.email}
              </a>
              <a
                href={site.contact.phoneHref}
                className="flex items-center gap-3 text-white/70 hover:text-white"
              >
                <Phone aria-hidden className="size-4 text-violet-glow" /> {site.contact.phone}
              </a>
            </div>
          </Reveal>
          <NodePattern
            inView
            className="pointer-events-none mt-12 w-full max-w-md opacity-40 max-lg:hidden"
          />
        </div>

        <Reveal delay={0.1}>
          <div className="card-brand border-x border-b border-x-white/10 border-b-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
