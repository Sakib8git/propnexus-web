import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { portfolioBlock } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function PortfolioTeaser() {
  return (
    <section aria-labelledby="portfolio-title" className="bg-cloud-white py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading heading={portfolioBlock} index={4} id="portfolio-title" />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href={portfolioBlock.cta.href} variant="outline" arrow>
              {portfolioBlock.cta.label}
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {portfolioBlock.projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 0.1}>
              <Link
                href={portfolioBlock.cta.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-deep-nexus"
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-110"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-midnight-ink via-midnight-ink/30 to-transparent transition-opacity duration-500 group-hover:opacity-90"
                />
                <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-midnight-ink/50 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur">
                  {p.category}
                </span>
                <span className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-white text-midnight-ink opacity-0 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100 max-lg:opacity-100 lg:-rotate-45">
                  <ArrowUpRight aria-hidden className="size-5" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="flex items-center gap-1.5 text-xs text-white/65">
                    <MapPin aria-hidden className="size-3.5" /> {p.location}
                  </span>
                  <span className="mt-2 block font-display text-xl leading-snug font-bold">
                    {p.title}
                  </span>
                  <span className="mt-3 block max-h-0 overflow-hidden text-sm text-violet-glow opacity-0 transition-all duration-500 group-hover:max-h-10 group-hover:opacity-100 max-lg:max-h-10 max-lg:opacity-100">
                    {p.result}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
