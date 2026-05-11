import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ArchitecturePreview } from "@/components/sections/architecture-preview";
import { ShowcaseGrid } from "@/components/sections/showcase-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <ArchitecturePreview />
      <ShowcaseGrid />
      <Testimonials />
      <CTA />
    </>
  );
}
