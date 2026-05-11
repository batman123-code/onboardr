import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { Boxes, GitGraph, Layers, ScanLine } from "lucide-react";
import { NeuralOrb } from "@/components/3d/neural-orb";
import { ShaderAnimation } from "@/components/ui/shader-animation";

export const metadata: Metadata = { title: "Visualizer" };
export const dynamic = "force-dynamic";

export default function VisualizerPage() {
  return (
    <>
      <PageHero
        eyebrow="Visualizer"
        title={
          <>
            See your codebase like a <span className="text-gradient">satellite map.</span>
          </>
        }
        description="The Visualizer is where the graph becomes physical. Spin it, slice it, focus on a service, replay a year."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">3D atlas</Badge>
          <Badge variant="outline">Time replay</Badge>
          <Badge variant="success">Owner-aware</Badge>
        </div>
      </PageHero>

      <section className="py-16">
        <div className="container">
          <Reveal>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <GlassCard className="lg:col-span-2 h-[460px] p-0">
                <div className="relative h-full">
                  <NeuralOrb />
                  <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(120%_60%_at_50%_0%,rgba(99,102,241,0.18),transparent_60%)]" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/[0.06] bg-background/40 px-3 py-1 backdrop-blur">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/80">
                      live atlas · 480 nodes
                    </span>
                  </div>
                </div>
              </GlassCard>

              <div className="grid grid-cols-1 gap-5">
                {[
                  {
                    icon: Boxes,
                    title: "Service map",
                    body: "Interactive 3D nodes with ownership, latency, and contract drift overlays.",
                  },
                  {
                    icon: GitGraph,
                    title: "Time replay",
                    body: "Scrub through your repo's history. Watch the moment a feature emerged.",
                  },
                  {
                    icon: ScanLine,
                    title: "Symbol search",
                    body: "Cmd-K anything. Onboardr resolves to files, lines, and recommended next steps.",
                  },
                  {
                    icon: Layers,
                    title: "Slice & focus",
                    body: "Isolate a domain, hide noise, share a deep link with your team.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-white/[0.06] bg-card/30 p-5 backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-3">
                      <card.icon className="h-4 w-4 text-primary" />
                      <h4 className="font-display text-base font-semibold">
                        {card.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Shader lab"
            title={
              <>
                A taste of the <span className="text-gradient">render pipeline.</span>
              </>
            }
            description="Every visualization in Onboardr is GPU-accelerated. This is the shader powering the Visualizer's ambient layer."
          />

          <Reveal className="mt-16">
            <ShaderAnimation
              height="h-[460px]"
              palette={["#22d3ee", "#6366f1", "#d946ef"]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
