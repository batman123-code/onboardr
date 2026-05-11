"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Database,
  Globe,
  Lock,
  Server,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

type NodeId = "edge" | "auth" | "api" | "ai" | "db";

interface NodeDef {
  id: NodeId;
  label: string;
  short: string;
  icon: LucideIcon;
  x: number; // 0-100
  y: number; // 0-100
  accent: string;
  hint: string;
}

const NODES: NodeDef[] = [
  {
    id: "edge",
    label: "Edge",
    short: "edge",
    icon: Globe,
    x: 14,
    y: 50,
    accent: "from-cyan-glow/40 to-cyan-glow/10",
    hint: "Stateless, globally replicated. Auth, rate limiting, orchestration.",
  },
  {
    id: "auth",
    label: "Auth",
    short: "auth",
    icon: Lock,
    x: 32,
    y: 22,
    accent: "from-neural-500/40 to-neural-500/10",
    hint: "Session, RBAC, signed webhooks. Encrypted at rest + in flight.",
  },
  {
    id: "api",
    label: "API",
    short: "api",
    icon: Server,
    x: 50,
    y: 50,
    accent: "from-plasma-500/40 to-plasma-500/10",
    hint: "Reasoning core. Long-context model + retrieval over the graph.",
  },
  {
    id: "ai",
    label: "AI orchestrator",
    short: "ai",
    icon: Cpu,
    x: 70,
    y: 22,
    accent: "from-neural-400/40 to-neural-400/10",
    hint: "Re-rankers, plan generators, citation grounding.",
  },
  {
    id: "db",
    label: "Datastore",
    short: "db",
    icon: Database,
    x: 84,
    y: 50,
    accent: "from-plasma-400/40 to-plasma-400/10",
    hint: "pgvector for embeddings · Postgres for metadata · S3 for blobs.",
  },
];

const EDGES: [NodeId, NodeId][] = [
  ["edge", "auth"],
  ["edge", "api"],
  ["auth", "api"],
  ["api", "ai"],
  ["ai", "db"],
  ["api", "db"],
];

export function ArchitecturePreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallax = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.7, 0.3]);

  const [hovered, setHovered] = useState<NodeId | null>(null);
  const isEdgeActive = (a: NodeId, b: NodeId) =>
    hovered != null && (a === hovered || b === hovered);

  return (
    <section ref={sectionRef} className="relative py-32">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Architecture"
          title={
            <>
              Onboardr maps your repo into a{" "}
              <span className="text-gradient">living atlas.</span>
            </>
          }
          description="Every service, every contract, every boundary — visualized as a real-time graph that you and your AI co-pilot can navigate together."
        />

        <Reveal className="mt-16">
          <motion.div
            style={{ y: parallax }}
            className="relative mx-auto w-full max-w-5xl"
          >
            <div
              className="relative overflow-visible rounded-3xl border border-white/[0.06] bg-card/30 backdrop-blur-xl"
              style={{
                boxShadow:
                  "0 30px 80px -30px rgba(99,102,241,0.45), 0 1px 0 0 rgba(255,255,255,0.04) inset",
              }}
            >
              {/* layered ambient backgrounds (all decorative, never block touch) */}
              <motion.div
                aria-hidden
                style={{ opacity: glowOpacity }}
                className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-aurora"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 rounded-3xl grid-bg opacity-30 mask-fade-y"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-12 -top-12 -z-10 h-24 rounded-full bg-[radial-gradient(closest-side,rgba(165,180,252,0.4),transparent)] blur-2xl"
              />

              {/* graph stage — explicit aspect ratio, breathes responsively */}
              <div className="relative isolate aspect-[2/1] min-h-[280px] sm:aspect-[20/9]">
                {/* edges (decorative layer, never receives pointer events) */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="archGrad" x1="0" x2="100" y1="0" y2="0">
                      <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#f0abfc" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.85" />
                    </linearGradient>
                    <linearGradient id="archGradActive" x1="0" x2="100" y1="0" y2="0">
                      <stop offset="0%" stopColor="#c7d2fe" />
                      <stop offset="50%" stopColor="#f5d0fe" />
                      <stop offset="100%" stopColor="#a5f3fc" />
                    </linearGradient>
                  </defs>

                  {EDGES.map(([from, to], i) => {
                    const a = NODES.find((n) => n.id === from)!;
                    const b = NODES.find((n) => n.id === to)!;
                    const active = isEdgeActive(from, to);
                    return (
                      <motion.line
                        key={`${from}-${to}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={
                          active ? "url(#archGradActive)" : "url(#archGrad)"
                        }
                        strokeWidth={active ? 0.36 : 0.22}
                        strokeDasharray="0.6 0.7"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{
                          pathLength: 1,
                          opacity: active ? 1 : 0.55,
                        }}
                        viewport={{ once: true, margin: "-10% 0px" }}
                        transition={{
                          delay: i * 0.08,
                          duration: 1.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    );
                  })}
                </svg>

                {/* traveling data packets */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  {EDGES.map(([from, to], i) => {
                    const a = NODES.find((n) => n.id === from)!;
                    const b = NODES.find((n) => n.id === to)!;
                    return (
                      <motion.circle
                        key={`packet-${i}`}
                        r="0.7"
                        fill="#c7d2fe"
                        initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                        animate={{
                          cx: [a.x, b.x],
                          cy: [a.y, b.y],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3.2,
                          repeat: Infinity,
                          delay: i * 0.5,
                          ease: "easeInOut",
                        }}
                        style={{
                          filter: "drop-shadow(0 0 1.2px rgba(165,180,252,0.9))",
                        }}
                      />
                    );
                  })}
                </svg>

                {/* nodes — these receive pointer interaction */}
                {NODES.map((n, i) => (
                  <motion.button
                    key={n.id}
                    type="button"
                    aria-label={`${n.label} service`}
                    onMouseEnter={() => setHovered(n.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(n.id)}
                    onBlur={() => setHovered(null)}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      delay: 0.15 + i * 0.08,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 will-change-transform focus-ring rounded-2xl"
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  >
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br ${n.accent} opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100`}
                    />
                    <span
                      className={`relative flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-gradient-to-br ${n.accent} px-3 py-2 backdrop-blur-md transition-shadow duration-300 group-hover:border-white/20 group-hover:shadow-[0_18px_48px_-18px_rgba(99,102,241,0.6)]`}
                    >
                      <n.icon className="h-4 w-4 text-foreground/95" />
                      <span className="whitespace-nowrap text-xs font-medium text-foreground">
                        {n.label}
                      </span>
                      <span className="ml-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60 sm:inline">
                        svc · {n.short}
                      </span>
                    </span>
                  </motion.button>
                ))}

                {/* hover detail card */}
                <motion.div
                  aria-live="polite"
                  initial={false}
                  animate={{
                    opacity: hovered ? 1 : 0,
                    y: hovered ? 0 : 6,
                  }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-x-4 bottom-4 mx-auto max-w-md rounded-2xl border border-white/[0.08] bg-background/80 px-4 py-3 backdrop-blur-md sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
                >
                  {hovered && (
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                        {NODES.find((n) => n.id === hovered)?.short}
                      </span>
                      <span className="h-3 w-px bg-white/10" />
                      <span className="text-sm text-foreground/90">
                        {NODES.find((n) => n.id === hovered)?.hint}
                      </span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* footer line */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] px-6 py-4 sm:px-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-foreground/85">live</span> · 5 services · 6 edges · last updated 12s ago
                </div>
                <Button asChild variant="secondary" size="sm">
                  <Link href="/architecture">
                    Explore architecture
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
