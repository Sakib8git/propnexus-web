import { intro } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/** Renders "[...]" segments of the text in violet. */
function withHighlight(text: string) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <span key={i} className="text-violet-glow">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}

export function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="relative scroll-mt-20 py-24 text-center lg:py-32"
    >
      <div className="container-site max-w-5xl">
        <Reveal>
          <p className="inline-block border-b border-white/60 pb-2 text-base text-white sm:text-lg">
            {intro.kicker}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            id="intro-title"
            className="title-display mx-auto mt-10 max-w-4xl text-white lg:text-[2.6rem]"
          >
            <span className="text-violet-glow">{intro.title.highlight}</span> {intro.title.lead}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-white/80 sm:text-lg">
            {withHighlight(intro.text)}
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10">
          <ButtonLink href={intro.cta.href}>{intro.cta.label}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
