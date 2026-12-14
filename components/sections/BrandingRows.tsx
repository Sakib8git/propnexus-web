import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brandingBlock } from "@/content/home";
import { getService } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function BrandingRows() {
  return (
    <section aria-labelledby="branding-title" className="bg-cloud-white py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading heading={brandingBlock} index={1} id="branding-title" />

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {brandingBlock.rows.map((row, i) => {
            const service = getService(row.slug);
            const flip = i % 2 === 1;
            return (
              <article
                key={row.slug}
                className="grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-20"
              >
                <RevealImage
                  src={row.image.src}
                  alt={row.image.alt}
                  from={flip ? "right" : "left"}
                  className={`aspect-[4/3] ${flip ? "lg:order-2" : ""}`}
                />
                <Reveal delay={0.15} className={flip ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3">
                    {service && (
                      <span className="flex size-11 items-center justify-center rounded-xl bg-soft-lavender text-nexus-purple">
                        <ServiceIcon icon={service.icon} />
                      </span>
                    )}
                    <span className="text-xs font-semibold tracking-eyebrow text-midnight-ink/50 uppercase">
                      {String(i + 1).padStart(2, "0")} / {service?.title}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl leading-tight font-bold text-midnight-ink sm:text-3xl lg:text-[2.1rem]">
                    {row.title}
                  </h3>
                  <p className="mt-5 max-w-lg leading-relaxed text-midnight-ink/70">{row.text}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <ButtonLink href="/contact">{row.cta}</ButtonLink>
                    <Link
                      href={`/services/${row.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-nexus-purple hover:text-signal-violet"
                    >
                      Learn more
                      <span className="sr-only"> about {service?.title}</span>
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
