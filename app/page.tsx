import { Hero } from "@/components/sections/Hero";
import { BrandingRows } from "@/components/sections/BrandingRows";
import { PerformanceCards } from "@/components/sections/PerformanceCards";
import { Process } from "@/components/sections/Process";
import { PortfolioTeaser } from "@/components/sections/PortfolioTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactSection } from "@/components/sections/ContactSection";
import { NodeDivider } from "@/components/sections/NodeDivider";
import { Faq } from "@/components/sections/Faq";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandingRows />
      <PerformanceCards />
      <Process />
      <PortfolioTeaser />
      <Testimonials />
      <ContactSection />
      <NodeDivider />
      <Faq />
      <Newsletter />
    </>
  );
}
