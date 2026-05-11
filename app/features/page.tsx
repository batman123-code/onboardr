import type { Metadata } from "next";
import Link from "next/link";
import {
  Brain,
  Compass,
  GitPullRequest,
  Layers,
  Network,
  Sparkles,
  Workflow,
  Eye,
  GitGraph,
  Cpu,
  ShieldCheck,
  Timer,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = { title: "Features" };
export const dynamic = "force-dynamic";

const PILLARS = [
  {
    icon: Brain,
    title: "Whole-codebase reasoning",
    description:
      "A model that has read every file in your repo before it answers. No hallucinations, no shrugged-off questions.",
    points: [
      "12.4M-token context window",
      "Symbol & dataflow grounding",
      "Citations on every answer",
    ],
  },
  {
    icon: Network,
    title: "Living architecture atlas",
    description:
      "Static analysis fused with runtime traces becomes one navigable map of services, modules, and contracts.",
    points: [
      "Auto-generated service graph",
      "Latency overlays",
      "Ownership annotations",
    ],
  },
  {
    icon: Compass,
    title: "Personalized ramp-up plans",
    description:
      "Plans tailored to a hire's stack, role, and team. Concrete tickets, real reading, real outcomes.",
    points: [
      "21d → 4d ramp-up",
      "Team-specific anchors",
      "Pairing recommendations",
    ],
  },
  {
    icon: GitPullRequest,
    title: "Beginner-friendly PR finder",
    description:
      "Ranked starter tasks based on complexity, ownership, and freshness. No more typo theatre.",
    points: ["Difficulty ladder", "Owner alignment", "Rolling re-rank"],
  },
  {
    icon: Workflow,
    title: "Architecture replay",
    description:
      "A cinematic timeline of how your repo evolved. Watch the moment caching landed or auth was rewritten.",
    points: ["Git → motion", "Search by feature", "Share moments"],
  },
  {
    icon: Sparkles,
    title: "Repo-aware chat",
    description:
      "A senior engineer in your editor. Calm, grounded, citation-first answers backed by real code.",
    points: ["File-level citations", "Refactor diff suggestions", "Action chips"],
  },
];

const SECONDARY = [
  {
    icon: Eye,
    title: "Explainable previews",
    body: "Hover any symbol to see a plain-English explanation backed by real call sites.",
  },
  {
    icon: GitGraph,
    title: "PR coaching",
    body: "Onboardr reviews your draft PR like a senior. It asks the right questions, gently.",
  },
  {
    icon: Cpu,
    title: "Edge-grade indexing",
    body: "Embeddings live close to your code. We never copy your repo to the public internet.",
  },
  {
    icon: ShieldCheck,
    title: "SOC2 + zero-retention",
    body: "Your code stays your code. Encrypted in flight, encrypted at rest, evicted on demand.",
  },
  {
    icon: Timer,
    title: "Sub-90s indexing",
    body: "Even 4M-line repositories index in under a coffee. Re-indexes are deltas, not rebuilds.",
  },
  {
    icon: Layers,
    title: "Polyglot from day one",
    body: "TypeScript, Go, Python, Rust, Kotlin, Ruby, Java — all first-class citizens.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={
          <>
            Six systems. One <span className="text-gradient">calm surface.</span>
          </>
        }
        description="Onboardr is built like a tightly integrated operating system, not a bag of features. Every layer is opinionated and considered."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">Senior-engineer parity</Badge>
          <Badge variant="outline">Polyglot</Badge>
          <Badge variant="success">SOC2</Badge>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] text-primary">
                      <p.icon className="h-4 w-4" />
                    </div>
                    <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-[0.18em]">
                      pillar · 0{i + 1}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 text-sm text-foreground/85">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-primary" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Beyond the headline"
            title={
              <>
                Smaller details that <span className="text-gradient">earn the trust.</span>
              </>
            }
            description="The product is mostly invisible until it isn't. These are the quiet calls that compound."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SECONDARY.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <div className="group relative h-full rounded-2xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-foreground/85">
                      <s.icon className="h-4 w-4" />
                    </div>
                    <h4 className="font-display text-base font-semibold">
                      {s.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                  <div className="pointer-events-none absolute inset-px rounded-[15px] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(99,102,241,0.12),transparent_70%)] opacity-0 transition group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">
              Want to see this on a real repo?
            </p>
            <Button asChild size="lg" variant="gradient">
              <Link href="/demo">Launch the demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
