"use client";

import { motion } from "framer-motion";
import { GitBranch, BookOpen, Compass, Rocket } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    icon: GitBranch,
    title: "Connect a repo",
    body: "Onboardr clones, indexes, and embeds in under two minutes. Multi-repo, monorepo, polyglot — all welcome.",
    code: "$ onboardr connect github.com/acme/api",
  },
  {
    icon: BookOpen,
    title: "Index & reason",
    body: "We build a deep semantic graph: symbols, types, dataflow, ownership, runtime traces, and freshness signals.",
    code: "indexed 12,402 files · 18,402 edges · 4 services",
  },
  {
    icon: Compass,
    title: "Generate the plan",
    body: "A multi-week onboarding plan, tuned to the new hire — the right files, the right people, the right ramp.",
    code: "plan: 21d default · 4d custom · 6 anchor files",
  },
  {
    icon: Rocket,
    title: "Ship in week one",
    body: "Beginner-friendly PRs, paired with chat, citations, and gentle nudges. Your first contribution is meaningful.",
    code: "$ onboardr suggest --difficulty easy --owner you",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-32">
      <div className="absolute inset-0 -z-10 grid-bg opacity-30 mask-fade-y" />
      <div className="container">
        <SectionHeading
          eyebrow="Sequence"
          title={
            <>
              From <span className="text-gradient">git remote</span> to confident contributor.
            </>
          }
          description="Four moves, ninety seconds, zero gatekeeping. Onboardr runs alongside your team, never blocking the path."
        />

        <div className="relative mt-16">
          <div className="absolute inset-x-8 top-12 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          <ol className="grid grid-cols-1 gap-5 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl">
                  <div className="absolute inset-x-6 top-6 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-primary">
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      step · 0{i + 1}
                    </span>
                  </div>
                  <div className="mt-16">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.05] bg-background/60 px-3 py-2.5 font-mono text-[11px] text-foreground/80">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.7 }}
                      className="inline-block overflow-hidden whitespace-nowrap"
                    >
                      {s.code}
                    </motion.span>
                  </div>

                  <div className="pointer-events-none absolute inset-px rounded-[22px] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(99,102,241,0.12),transparent_60%)] opacity-0 transition group-hover:opacity-100" />
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
