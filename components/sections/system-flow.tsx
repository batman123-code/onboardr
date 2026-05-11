"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
import {
  Cloud,
  Cpu,
  Database,
  Globe,
  Lock,
  Network,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

interface FlowStage {
  id: string;
  step: string;
  title: string;
  body: string;
  icon: LucideIcon;
  signals: string[];
  /** 0..1 — center of this stage along scroll progress */
  at: number;
  /** node coordinates for the live diagram (0..100) */
  x: number;
  y: number;
}

const STAGES: FlowStage[] = [
  {
    id: "ingest",
    step: "01",
    title: "Ingest the repo",
    body:
      "Onboardr clones, walks, and chunks. Multi-repo, monorepo, polyglot — every file gets a typed handle and a freshness signal.",
    icon: Globe,
    signals: ["12,402 files", "polyglot tree", "freshness signal"],
    at: 0.08,
    x: 12,
    y: 30,
  },
  {
    id: "verify",
    step: "02",
    title: "Verify trust boundaries",
    body:
      "Edge auth and customer-scoped keys gate everything. Code never leaves your tenancy, embeddings live next to your data.",
    icon: Lock,
    signals: ["SOC2", "zero retention", "scoped keys"],
    at: 0.27,
    x: 32,
    y: 60,
  },
  {
    id: "graph",
    step: "03",
    title: "Build the graph",
    body:
      "Symbols, contracts, dataflow, and runtime traces fuse into a single live atlas you can navigate and reason over.",
    icon: Network,
    signals: ["18,402 edges", "ownership", "latency overlays"],
    at: 0.46,
    x: 50,
    y: 30,
  },
  {
    id: "reason",
    step: "04",
    title: "Reason with citations",
    body:
      "A long-context model answers grounded in real files and lines. If we can't cite it, we don't ship the answer.",
    icon: Cpu,
    signals: ["12.4M tokens", "0 hallucinations", "cite-rate 94%"],
    at: 0.65,
    x: 68,
    y: 60,
  },
  {
    id: "store",
    step: "05",
    title: "Store + replay",
    body:
      "Embeddings in pgvector, metadata in Postgres, raw artifacts in S3. Replay the repo's history as a cinematic timeline.",
    icon: Database,
    signals: ["pgvector", "git → motion", "deltas, not rebuilds"],
    at: 0.84,
    x: 88,
    y: 30,
  },
];

const EDGES: [number, number][] = STAGES.slice(0, -1).map((_, i) => [i, i + 1]);

const SUPPORTING_LAYERS = [
  { icon: Cloud, label: "Workers" },
  { icon: Server, label: "Reasoning core" },
  { icon: Sparkles, label: "Re-rankers" },
];

export function SystemFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smoothed progress so highlights feel inertial
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate"
      style={{ minHeight: `${100 * (STAGES.length + 1)}vh` }}
      aria-label="Onboardr system flow"
    >
      {/* heading lives at the top of the long scroll region */}
      <div className="container relative pt-32">
        <SectionHeading
          eyebrow="System flow"
          title={
            <>
              From <span className="text-gradient">git remote</span> to grounded answer.
            </>
          }
          description="Scroll to walk the pipeline. Each stage holds the diagram, narrates the layer, and shows the signals it produces."
        />
      </div>

      {/* sticky stage — the diagram pins while scroll progresses */}
      <div className="sticky top-0 z-10 flex h-[100svh] items-center">
        <div className="container relative grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* left: live diagram */}
          <div className="relative lg:col-span-7">
            <DiagramStage progress={progress} />
          </div>

          {/* right: narration */}
          <div className="relative lg:col-span-5">
            <Narration progress={progress} />
          </div>
        </div>
      </div>

      {/* trailing supporting strip so the section ends gracefully */}
      <div className="container relative z-20 pb-24 pt-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SUPPORTING_LAYERS.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-card/30 px-5 py-4 backdrop-blur-xl"
            >
              <s.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{s.label}</span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                always-on
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DiagramStage({ progress }: { progress: MotionValue<number> }) {
  return (
    <div
      className="relative overflow-visible rounded-3xl border border-white/[0.06] bg-card/30 p-5 backdrop-blur-xl sm:p-7"
      style={{
        boxShadow:
          "0 30px 80px -30px rgba(99,102,241,0.5), 0 1px 0 0 rgba(255,255,255,0.04) inset",
      }}
    >
      {/* ambient layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-aurora opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl grid-bg opacity-25 mask-fade-y"
      />

      <div className="relative isolate aspect-[16/10]">
        {/* edges */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="flowGrad" x1="0" x2="100" y1="0" y2="0">
              <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#f0abfc" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {EDGES.map(([i, j], k) => {
            const a = STAGES[i];
            const b = STAGES[j];
            return (
              <motion.line
                key={k}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="url(#flowGrad)"
                strokeWidth="0.32"
                strokeDasharray="0.6 0.7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: k * 0.1, duration: 1.2 }}
              />
            );
          })}
        </svg>

        {/* traveling cursor that rides the path with scroll */}
        <FlowCursor progress={progress} />

        {/* stages */}
        {STAGES.map((s, i) => (
          <StageNode key={s.id} stage={s} index={i} progress={progress} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
        <span>
          <span className="text-foreground/85">live</span> · 5 stages · pinned diagram
        </span>
        <span>onboardr · pipeline v0.42</span>
      </div>
    </div>
  );
}

function FlowCursor({ progress }: { progress: MotionValue<number> }) {
  // map progress (0..1) onto a piecewise path through STAGES
  const cx = useTransform(progress, (p) => xAt(p));
  const cy = useTransform(progress, (p) => yAt(p));

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    >
      <motion.circle
        r="1.4"
        fill="#fff"
        cx={cx}
        cy={cy}
        style={{ filter: "drop-shadow(0 0 3px rgba(196,181,253,0.95))" }}
      />
      <motion.circle
        r="3"
        fill="rgba(196,181,253,0.25)"
        cx={cx}
        cy={cy}
      />
    </svg>
  );
}

function xAt(p: number) {
  const t = clamp01((p - 0.05) / 0.9);
  return interpAlong(t, STAGES.map((s) => s.x));
}
function yAt(p: number) {
  const t = clamp01((p - 0.05) / 0.9);
  return interpAlong(t, STAGES.map((s) => s.y));
}
function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}
function interpAlong(t: number, points: number[]) {
  if (points.length < 2) return points[0] ?? 0;
  const segs = points.length - 1;
  const f = t * segs;
  const i = Math.min(segs - 1, Math.floor(f));
  const lo = points[i];
  const hi = points[i + 1];
  return lo + (hi - lo) * (f - i);
}

function StageNode({
  stage,
  index,
  progress,
}: {
  stage: FlowStage;
  index: number;
  progress: MotionValue<number>;
}) {
  // distance from this stage's center along scroll → opacity, scale, glow
  const intensity = useTransform(progress, (p) => {
    const d = Math.abs(p - stage.at);
    return Math.max(0, 1 - d / 0.18);
  });
  const scale = useTransform(intensity, (v) => 1 + v * 0.08);
  const glow = useTransform(intensity, (v) => 0.25 + v * 0.75);
  const ringOpacity = useTransform(intensity, (v) => 0.2 + v * 0.6);

  return (
    <motion.div
      style={{
        left: `${stage.x}%`,
        top: `${stage.y}%`,
        scale,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.span
        aria-hidden
        style={{ opacity: glow }}
        className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(closest-side,rgba(165,180,252,0.55),transparent)] blur-xl"
      />
      <motion.span
        aria-hidden
        style={{ opacity: ringOpacity }}
        className="pointer-events-none absolute -inset-2 rounded-2xl border border-primary/40"
      />
      <span className="relative flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-background/70 px-3 py-2 backdrop-blur-md">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-neural-500/30 to-plasma-500/20 text-foreground">
          <stage.icon className="h-3.5 w-3.5" />
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
            {stage.step} · {stage.id}
          </span>
          <span className="text-xs font-medium text-foreground">
            {stage.title}
          </span>
        </span>
      </span>
    </motion.div>
  );
}

function Narration({ progress }: { progress: MotionValue<number> }) {
  const activeIndex = useTransform(progress, (p) => {
    let best = 0;
    let bestDist = Infinity;
    STAGES.forEach((s, i) => {
      const d = Math.abs(p - s.at);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    return best;
  });

  return (
    <div className="relative">
      <ul className="flex flex-col gap-3">
        {STAGES.map((stage, i) => (
          <NarrationItem
            key={stage.id}
            stage={stage}
            index={i}
            activeIndex={activeIndex}
            progress={progress}
          />
        ))}
      </ul>
      <p className="mt-6 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
        scroll to advance · keyboard ↓ also works
      </p>
    </div>
  );
}

function NarrationItem({
  stage,
  index,
  activeIndex,
  progress,
}: {
  stage: FlowStage;
  index: number;
  activeIndex: MotionValue<number>;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (a) => (a === index ? 1 : 0.42));
  const x = useTransform(activeIndex, (a) => (a === index ? 0 : -4));
  const blur = useTransform(activeIndex, (a) => (a === index ? 0 : 1.5));
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const intensity = useTransform(progress, (p) => {
    const d = Math.abs(p - stage.at);
    return Math.max(0, 1 - d / 0.18);
  });
  const barScale = useTransform(intensity, (v) => 0.4 + v * 0.6);

  return (
    <motion.li
      style={{ opacity, x, filter }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-card/30 px-5 py-4 backdrop-blur-xl"
      )}
    >
      <motion.span
        aria-hidden
        style={{ scaleY: barScale }}
        className="absolute inset-y-3 left-0 w-[3px] origin-center rounded-full bg-gradient-to-b from-neural-400 via-plasma-400 to-cyan-glow"
      />
      <div className="flex items-start gap-3 pl-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {stage.step}
        </span>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-foreground">
            {stage.title}
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
            {stage.body}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {stage.signals.map((sig) => (
              <span
                key={sig}
                className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-foreground/75"
              >
                {sig}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.li>
  );
}
