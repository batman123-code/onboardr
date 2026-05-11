"use client";

import { motion } from "framer-motion";
import { GitPullRequest, Clock4, ArrowUpRight } from "lucide-react";

const PRS = [
  {
    title: "Add retry-with-jitter to billing webhook",
    file: "server/billing/verify.ts",
    difficulty: "easy",
    eta: "~2h",
    owner: "Naomi",
    rationale: "Existing test scaffolding · low blast radius · paired example in repo.",
  },
  {
    title: "Replace polling with SSE for usage events",
    file: "workers/poller.ts",
    difficulty: "medium",
    eta: "~1d",
    owner: "Daniel",
    rationale: "Three callers, all internal. Onboardr drafted the migration plan.",
  },
  {
    title: "Tighten typing on `Repo.index()`",
    file: "lib/repo.ts",
    difficulty: "easy",
    eta: "~45m",
    owner: "Imani",
    rationale: "Unused generic param · removing it improves inference downstream.",
  },
  {
    title: "Add CI step for visualizer screenshot diff",
    file: ".github/workflows/visualizer.yml",
    difficulty: "medium",
    eta: "~3h",
    owner: "Liam",
    rationale: "Catches regressions on the 3D atlas pipeline before they ship.",
  },
];

export function SuggestedPRs() {
  return (
    <div className="rounded-3xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl">
      <header className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            starter pull requests · ranked
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">
            Tasks you can ship this week
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-emerald-200">
          updated 12s ago
        </span>
      </header>

      <ul className="mt-6 space-y-2">
        {PRS.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.05] bg-background/40 p-4 transition hover:border-white/15 hover:bg-background/55"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-primary">
                <GitPullRequest className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-medium text-foreground">{p.title}</div>
                  <span
                    className={
                      "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] " +
                      (p.difficulty === "easy"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                        : "border-amber-400/30 bg-amber-400/10 text-amber-200")
                    }
                  >
                    {p.difficulty}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="font-mono">{p.file}</span>
                  <span className="opacity-50">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock4 className="h-3 w-3" /> {p.eta}
                  </span>
                  <span className="opacity-50">·</span>
                  <span>owner: {p.owner}</span>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                  {p.rationale}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
