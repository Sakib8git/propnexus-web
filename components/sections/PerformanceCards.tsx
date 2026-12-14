import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { performanceBlock } from "@/content/home";
import { getService } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";

export function PerformanceCards() {
  return (
    <section aria-labelledby="performance-title" className="bg-soft-lavender py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading heading={performanceBlock} index={2} id="performance-title" />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href="/services" variant="outline" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {performanceBlock.cards.map((card, i) => {
            const service = getService(card.slug);
            return (
              <Reveal as="li" key={card.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/services/${card.slug}`}
                  className="group card-brand relative flex h-full flex-col overflow-hidden bg-white p-7 shadow-[0_1px_0_rgba(23,18,56,0.04)] transition-all duration-500 ease-calm hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(34,0,94,0.35)] lg:p-8"
                >
                  {/* violet wash on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-br from-deep-nexus to-nexus-purple opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="relative flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-soft-lavender text-nexus-purple transition-colors duration-500 group-hover:bg-white/10 group-hover:text-white">
                      {service && <ServiceIcon icon={service.icon} className="size-6" />}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-midnight-ink/30 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </span>
                  <h3 className="relative mt-8 text-xl font-bold text-midnight-ink transition-colors duration-500 group-hover:text-white">
                    {card.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-midnight-ink/65 transition-colors duration-500 group-hover:text-white/75">
                    {card.text}
                  </p>
                  <span className="relative mt-6 text-sm font-semibold text-nexus-purple transition-colors duration-500 group-hover:text-violet-glow">
                    Learn more
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
