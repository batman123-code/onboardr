import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About" };
export const dynamic = "force-dynamic";

const SERVICES = [
  {
    when: "Index",
    what:
      "Whole-codebase indexing in under 90 seconds. Polyglot, monorepo-aware, with a live freshness signal so the graph never goes stale.",
  },
  {
    when: "Atlas",
    what:
      "A real-time architecture map with ownership, latency overlays, and one-click drill-down from service to symbol to commit.",
  },
  {
    when: "Plan",
    what:
      "Personalized ramp-up plans paced for the hire — concrete tickets, paired reading, and citations to the exact files that matter.",
  },
  {
    when: "Chat",
    what:
      "Repo-aware AI grounded in real files and lines. Every answer is verifiable, every suggestion ships with a diff you can apply.",
  },
];

const VALUES = [
  {
    title: "Clarity over cleverness",
    body: "We prefer the boring obvious answer to the impressive abstract one.",
  },
  {
    title: "Cite or shut up",
    body: "If we can't show the file, we won't ship the claim.",
  },
  {
    title: "Calm by default",
    body: "Onboardr never shouts. The product earns attention, never demands it.",
  },
  {
    title: "Small surface, deep system",
    body: "Few features, ferociously tuned. We say no to most things.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Built by engineers who got <span className="text-gradient">tired of week-one chaos.</span>
          </>
        }
        description="Onboardr is an opinionated, deeply-engineered product. We treat onboarding as a first-class engineering problem — because it is."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">Founded 2026</Badge>
          <Badge variant="outline">Distributed</Badge>
          <Badge variant="success">Hiring</Badge>
        </div>
      </PageHero>

      <section id="manifesto" className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Manifesto"
            title={
              <>
                Codebases are <span className="text-gradient">people problems.</span>
              </>
            }
            description="The friction is never the language or the framework. It's the missing context, the unnamed conventions, the institutional memory that lives in three engineers' heads."
          />

          <Reveal className="mt-14">
            <div className="prose prose-invert mx-auto max-w-3xl text-base leading-relaxed text-foreground/85">
              <p>
                Every team has the same hidden tax: a brilliant engineer joins, and for
                two months the codebase resists them. Wikis are stale. Docs are
                aspirational. Tribal knowledge is gated behind whoever happens to be
                online.
              </p>
              <p>
                Onboardr is our refusal to accept this as the cost of doing business.
                We believe a codebase that can't explain itself is a codebase that
                can't onboard, refactor, or evolve fast enough to matter.
              </p>
              <p>
                We're building an operating system for codebase intelligence. It is
                quiet, fast, and senior. It cites its work. It earns its keep in week
                one and keeps earning it forever.
              </p>
              <p className="text-foreground">— Ayush &amp; the Onboardr team</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                What we ship to <span className="text-gradient">your team.</span>
              </>
            }
            description="Four surfaces, one graph. Each one earns its place in the engineering loop — index, atlas, plan, chat."
          />
          <div className="mt-14 space-y-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.when} delay={i * 0.08}>
                <div className="group grid grid-cols-1 items-center gap-4 rounded-3xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl sm:grid-cols-[200px_1fr]">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    0{i + 1} · {s.when}
                  </div>
                  <p className="text-base text-foreground/90">{s.what}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Values"
            title={
              <>
                What we hire for. <span className="text-gradient">What we measure.</span>
              </>
            }
          />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="rounded-3xl border border-white/[0.06] bg-card/30 p-7 backdrop-blur-xl">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">
              We are hiring engineers who care about how the work feels.
            </p>
            <Button asChild size="lg" variant="gradient">
              <Link href="/demo">Meet the product</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
