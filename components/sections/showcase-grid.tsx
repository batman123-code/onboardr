import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";

export function ShowcaseGrid() {
  return (
    <section className="relative">
      <div className="container pt-32">
        <SectionHeading
          eyebrow="Editorial"
          title={
            <>
              Built for the teams who treat <span className="text-gradient">code as a craft.</span>
            </>
          }
          description="A cinematic look at the surfaces, systems, and signals that make Onboardr feel inevitable."
        />
      </div>
      <ScrollTiltedGrid maxWidth="2xl" gap={12} maxTilt={62} rounded="1rem" />
    </section>
  );
}
