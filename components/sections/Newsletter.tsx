import { newsletterBlock } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { NodePattern } from "@/components/graphics/NodePattern";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="bg-cloud-white pb-24 lg:pb-32">
      <div className="container-site">
        <Reveal>
          <div className="on-dark relative overflow-hidden rounded-3xl bg-deep-nexus px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
            <NodePattern
              inView
              className="absolute -right-24 -bottom-64 w-[640px] opacity-30 max-md:hidden"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <Eyebrow index={8} tone="light">
                  {newsletterBlock.eyebrow}
                </Eyebrow>
                <h2
                  id="newsletter-title"
                  className="mt-4 text-3xl leading-tight font-bold sm:text-4xl"
                >
                  {newsletterBlock.title}
                </h2>
                <p className="mt-4 max-w-md text-white/70">{newsletterBlock.text}</p>
              </div>
              <NewsletterForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
