import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";

export const metadata: Metadata = { title: "Experience" };
export const dynamic = "force-dynamic";

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title={
          <>
            A command center for{" "}
            <span className="text-gradient">codebase intelligence.</span>
          </>
        }
        description="Onboardr is the surface where engineers, AI, and architecture meet. Calm by default, cinematic when it matters."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">Real-time</Badge>
          <Badge variant="outline">Cinematic</Badge>
          <Badge variant="success">Operator-grade</Badge>
        </div>
      </PageHero>

      <section className="py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Surfaces"
            title={
              <>
                Where the team <span className="text-gradient">spends the day.</span>
              </>
            }
            description="Three surfaces, woven together by a single graph. Switch between them with a chord, never lose your place."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: "Atlas",
                tag: "MAP",
                body: "A real-time map of your services, modules, and contracts. Hover for ownership, click for context.",
              },
              {
                title: "Plan",
                tag: "RAMP",
                body: "Personalized onboarding plans for every new hire. Concrete, paced, and revisable.",
              },
              {
                title: "Chat",
                tag: "ASK",
                body: "Repo-aware AI grounded in citations. Every answer is verifiable, every suggestion is actionable.",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.06] bg-card/30 p-7 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-semibold tracking-tight">
                      {c.title}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      {c.tag}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                  <div className="mt-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="font-mono uppercase tracking-[0.2em]">
                      surface · 0{i + 1}
                    </span>
                    <span>↗ explore</span>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-[22px] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(99,102,241,0.12),transparent_60%)] opacity-0 transition group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="container pt-24">
          <SectionHeading
            eyebrow="Editorial"
            title={
              <>
                Designed with the same care as a <span className="text-gradient">flagship product.</span>
              </>
            }
          />
        </div>
        <ScrollTiltedGrid maxWidth="2xl" gap={12} maxTilt={62} rounded="1rem" />
      </section>
    </>
  );
}
