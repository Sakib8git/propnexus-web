import { Quote } from "lucide-react";
import { testimonialsBlock } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const { items, logos, logosTitle } = testimonialsBlock;
  return (
    <section aria-labelledby="testimonials-title" className="bg-soft-lavender py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          heading={testimonialsBlock}
          index={5}
          id="testimonials-title"
          align="center"
        />

        <ul className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {items.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 0.1}>
              <figure className="card-brand flex h-full flex-col bg-white p-8">
                <Quote aria-hidden className="size-8 text-signal-violet" strokeWidth={1.5} />
                <blockquote className="mt-6 flex-1 text-[17px] leading-relaxed text-midnight-ink/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-midnight-ink/10 pt-6">
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full bg-deep-nexus font-display text-sm font-bold text-white"
                  >
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-midnight-ink">{t.name}</span>
                    <span className="block text-sm text-midnight-ink/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        {/* Client logos: a calm marquee (pauses on hover, static with reduced motion) */}
        <div className="mt-20">
          <p className="text-center text-xs font-semibold tracking-eyebrow text-midnight-ink/50 uppercase">
            {logosTitle}
          </p>
          <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <ul className="flex w-max animate-[marquee_40s_linear_infinite] gap-4 group-hover:[animation-play-state:paused]">
              {[...logos, ...logos].map((logo, i) => (
                <li
                  key={i}
                  aria-hidden={i >= logos.length}
                  className="flex h-20 w-48 items-center justify-center rounded-xl border border-dashed border-nexus-purple/25 bg-white/60 text-sm font-semibold tracking-wide text-midnight-ink/35"
                >
                  {logo}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
