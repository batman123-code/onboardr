"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section className="relative py-32">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-card/40 p-10 backdrop-blur-2xl sm:p-16">
            <div className="absolute inset-0 -z-10 bg-aurora opacity-70" />
            <div className="absolute -inset-px -z-10 rounded-[28px] [background:conic-gradient(from_90deg_at_50%_50%,rgba(99,102,241,0.6),rgba(217,70,239,0.6),rgba(34,211,238,0.6),rgba(99,102,241,0.6))] opacity-30 blur-2xl" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-foreground/80 backdrop-blur">
                <Sparkles className="h-3 w-3" />
                Ready when you are
              </span>
              <h2 className="mt-6 font-display text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Make your codebase <br className="hidden sm:block" />
                <span className="text-gradient">finally explain itself.</span>
              </h2>
              <p className="mt-6 text-balance text-base text-muted-foreground sm:text-lg">
                Bring Onboardr into a sandbox repo today. Index, explore, and ship a
                meaningful PR before the kickoff coffee gets cold.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <MagneticButton asChild size="xl" className="shadow-glow-lg">
                  <Link href="/demo">
                    <Sparkles className="h-4 w-4" />
                    Launch the demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <Button asChild size="xl" variant="outline">
                  <Link href="/architecture">Explore architecture</Link>
                </Button>
              </div>

              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                no credit card · disposable workspace · 90-second index
              </p>
            </motion.div>

            {/* corner accents */}
            <span className="pointer-events-none absolute left-0 top-0 h-px w-24 bg-gradient-to-r from-white/30 to-transparent" />
            <span className="pointer-events-none absolute left-0 top-0 h-24 w-px bg-gradient-to-b from-white/30 to-transparent" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-px w-24 bg-gradient-to-l from-white/30 to-transparent" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-24 w-px bg-gradient-to-t from-white/30 to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
