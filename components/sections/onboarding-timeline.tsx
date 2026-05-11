"use client";

import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";

const STEPS = [
  {
    day: "Day 1",
    title: "Atlas walkthrough",
    body: "Onboardr generates a guided tour of six anchor files. Estimated 90 minutes.",
    done: true,
  },
  {
    day: "Day 2",
    title: "Shadow PR review",
    body: "Sit in on three live PRs in your domain. Onboardr highlights what to watch.",
    done: true,
  },
  {
    day: "Day 3",
    title: "First starter PR",
    body: "Ship a real, low-risk improvement. Reviewed by your assigned mentor.",
    done: false,
    active: true,
  },
  {
    day: "Day 5",
    title: "Domain deep-dive",
    body: "Pair with module owner on a focused architectural walkthrough.",
    done: false,
  },
  {
    day: "Week 2",
    title: "Internal RFC",
    body: "Author a small RFC proposing one improvement. Onboardr drafts the skeleton.",
    done: false,
  },
];

export function OnboardingTimeline() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-30" />

      <header className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            ramp-up plan · v1
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">
            Personalized for: <span className="text-gradient">Maya · Backend</span>
          </h3>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <ProgressRing value={45} />
          <div className="text-right">
            <div className="text-sm font-medium">2 / 5 done</div>
            <div className="text-[11px] text-muted-foreground">on track</div>
          </div>
        </div>
      </header>

      <ol className="relative mt-8 space-y-3 pl-6">
        <span className="absolute left-[10px] top-1 bottom-1 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="relative pl-6"
          >
            <span className="absolute left-[-6px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-white/[0.08] bg-background">
              {s.done ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : s.active ? (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
              ) : (
                <Circle className="h-2.5 w-2.5 text-muted-foreground" />
              )}
            </span>
            <div className="flex flex-col gap-1 rounded-2xl border border-white/[0.04] bg-background/40 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {s.day}
                </span>
                {s.active && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/95">
                    in progress
                  </span>
                )}
              </div>
              <div className="text-sm font-medium text-foreground">{s.title}</div>
              <div className="text-[12px] text-muted-foreground">{s.body}</div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function ProgressRing({ value }: { value: number }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <svg width="48" height="48" viewBox="0 0 48 48">
      <circle
        cx="24"
        cy="24"
        r={r}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
        fill="none"
      />
      <motion.circle
        cx="24"
        cy="24"
        r={r}
        stroke="url(#ring-grad)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        initial={{ strokeDasharray: `0 ${c}` }}
        whileInView={{ strokeDasharray: `${(value / 100) * c} ${c}` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        transform="rotate(-90 24 24)"
      />
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="50%" stopColor="#f0abfc" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
