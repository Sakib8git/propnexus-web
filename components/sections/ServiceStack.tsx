import type { Heading, ServiceCard } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackCard } from "./StackCard";

/**
 * Section title + full-width image cards that stack on top of each other as you scroll.
 * Used for both the brand block and the performance block.
 */
export function ServiceStack({
  block,
  index,
  id,
}: {
  block: Heading & { cards: ServiceCard[]; cta: string };
  index: number;
  id: string;
}) {
  return (
    <section aria-labelledby={id} className="relative py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading heading={block} index={index} id={id} />
      </div>
      <ul className="mx-auto mt-14 max-w-[1440px] px-3 sm:px-5 lg:mt-20 lg:px-6">
        {block.cards.map((card, i) => (
          <StackCard
            key={card.slug}
            card={card}
            cta={block.cta}
            index={i}
            total={block.cards.length}
          />
        ))}
      </ul>
    </section>
  );
}
