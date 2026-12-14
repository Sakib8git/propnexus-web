import { processBlock } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { NodePattern } from "@/components/graphics/NodePattern";
import { ProcessLine } from "./ProcessLine";

export function Process() {
  return (
    <section
      aria-labelledby="process-title"
      className="on-dark relative overflow-hidden bg-deep-nexus py-24 text-white lg:py-32"
    >
      <NodePattern
        inView
        className="absolute -top-24 -left-48 w-[820px] opacity-25 max-md:hidden"
      />
      <div
        aria-hidden
        className="absolute -right-40 bottom-0 size-[520px] rounded-full bg-signal-violet/25 blur-[140px]"
      />

      <div className="container-site relative">
        <SectionHeading
          heading={processBlock}
          index={3}
          id="process-title"
          tone="dark"
          align="center"
        />

        {/* Steps linked by the node-line motif */}
        <div className="relative mt-16 lg:mt-20">
          <ProcessLine count={processBlock.steps.length} />
          <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processBlock.steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={0.15 + i * 0.15}
                className="relative pl-14 lg:pt-16 lg:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full bg-signal-violet text-sm font-bold ring-8 ring-signal-violet/20 lg:size-11"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold text-white lg:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-white/65">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Stats */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm lg:mt-28">
          <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {processBlock.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className={`flex flex-col-reverse justify-end gap-2 p-6 sm:p-8 lg:p-10 ${
                  i < 2 ? "max-lg:border-b max-lg:border-white/10" : ""
                } ${i % 2 === 0 ? "max-lg:border-r max-lg:border-white/10" : ""}`}
              >
                <dt className="text-sm leading-snug text-white/60">{s.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <p className="mt-4 text-center text-xs text-white/40">{processBlock.statsNote}</p>
      </div>
    </section>
  );
}
