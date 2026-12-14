import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServiceStack } from "@/components/sections/ServiceStack";
import { Process } from "@/components/sections/Process";
import { PortfolioTeaser } from "@/components/sections/PortfolioTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactSection } from "@/components/sections/ContactSection";
import { Faq } from "@/components/sections/Faq";
import { brandingBlock, performanceBlock } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServiceStack block={brandingBlock} index={1} id="branding-title" />
      <ServiceStack block={performanceBlock} index={2} id="performance-title" />
      <Process />
      <PortfolioTeaser />
      <Testimonials />
      <ContactSection />
      <Faq />
    </>
  );
}
