import type { Metadata } from "next";
import {
  Brain,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  Server,
  Sparkles,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { ArchitecturePreview } from "@/components/sections/architecture-preview";
import { SystemFlow } from "@/components/sections/system-flow";

export const metadata: Metadata = { title: "Architecture" };
export const dynamic = "force-dynamic";

const LAYERS = [
  {
    icon: Globe,
    title: "Edge runtime",
    body: "Stateless, globally replicated. Auth, rate limiting, and orchestration live close to the user.",
  },
  {
    icon: Server,
    title: "Reasoning core",
    body: "Long-context model with retrieval over your repo's semantic graph. Always grounded.",
  },
  {
    icon: Network,
    title: "Graph engine",
    body: "Symbol, dataflow, dependency, and ownership data fused into a single live graph.",
  },
  {
    icon: Database,
    title: "Vector + relational store",
    body: "pgvector for embeddings, Postgres for metadata, S3-compatible for raw artifacts.",
  },
  {
    icon: Cloud,
    title: "Workers",
    body: "Indexing, watchers, and re-rankers fan out across an autoscaled queue.",
  },
  {
    icon: Lock,
    title: "Trust boundary",
    body: "Encrypted in flight + at rest. Customer-scoped keys. Zero retention by default.",
  },
];

const PRINCIPLES = [
  {
    title: "Calm by default",
    body: "We push surface area down, not up. The default UI is quiet because the model is confident.",
  },
  {
    title: "Cite or shut up",
    body: "Every claim links to a real file, line, and commit. If we can't cite, we don't ship the answer.",
  },
  {
    title: "Local feels good",
    body: "An offline-first index runs on your laptop. Cloud is for scale, never for lock-in.",
  },
  {
    title: "Speed is a feature",
    body: "Sub-90s first index, sub-200ms search. We pay for milliseconds with engineering, not abstractions.",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Architecture"
        title={
          <>
            A <span className="text-gradient">living atlas</span>, not a static diagram.
          </>
        }
        description="Onboardr's architecture is built to be inspected. Every layer is observable, every decision is versioned, every contract has an owner."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">Edge-first</Badge>
          <Badge variant="outline">Postgres + pgvector</Badge>
          <Badge variant="success">Zero retention</Badge>
        </div>
      </PageHero>

      <ArchitecturePreview />

      <SystemFlow />

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Stack"
            title={
              <>
                Six layers. <span className="text-gradient">Tight contracts.</span>
              </>
            }
            description="Each layer knows what it owns and what it doesn't. That clarity is why we move fast safely."
          />

          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LAYERS.map((l, i) => (
              <Reveal key={l.title} delay={(i % 3) * 0.06}>
                <GlassCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] text-primary">
                      <l.icon className="h-4 w-4" />
                    </div>
                    <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-[0.18em]">
                      layer · 0{i + 1}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {l.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {l.body}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Principles"
            title={
              <>
                What we <span className="text-gradient">refuse</span> to compromise on.
              </>
            }
            description="Every architectural call we make is downstream of these four principles. They are the load-bearing walls."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-card/30 p-7 backdrop-blur-xl">
                  <span className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    p · 0{i + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="grid grid-cols-1 gap-5 rounded-3xl border border-white/[0.06] bg-card/30 p-8 backdrop-blur-xl md:grid-cols-3">
              {[
                { icon: Sparkles, label: "First index", value: "< 90s" },
                { icon: Brain, label: "Context window", value: "12.4M tokens" },
                { icon: ShieldCheck, label: "Compliance", value: "SOC2 · GDPR · CCPA" },
                { icon: Layers, label: "Languages", value: "TS · Go · Py · Rust · Kotlin · Ruby" },
                { icon: Cpu, label: "Reranking", value: "300ms · adaptive" },
                { icon: GitBranch, label: "Replay window", value: "Full git history" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.04] bg-background/40 px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <row.icon className="h-4 w-4 text-primary" />
                    <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {row.label}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{row.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
