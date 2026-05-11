"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { Marquee } from "@/components/ui/marquee";

const QUOTES = [
  {
    name: "Naomi Okafor",
    role: "Staff Engineer · Stripe",
    quote:
      "By Wednesday of week one, my new hire shipped a real PR — not a typo fix. That was unthinkable a year ago.",
  },
  {
    name: "Daniel Park",
    role: "VP Eng · Linear",
    quote:
      "Onboardr replaced a 60-page wiki nobody read. Now the codebase explains itself, and the wiki is obsolete.",
  },
  {
    name: "Imani Joseph",
    role: "Tech Lead · Vercel",
    quote:
      "It's the first AI tool that doesn't try to write the code for you. It teaches the codebase. That's the rare thing.",
  },
  {
    name: "Anika Mehta",
    role: "Engineering Manager · Notion",
    quote:
      "Our ramp-up time dropped from 21 days to 4. We measured it across nine hires. Onboardr earned its keep in week one.",
  },
  {
    name: "Liam Chen",
    role: "Senior · Figma",
    quote:
      "Architecture diagrams that are correct on Tuesday and still correct on Friday. Wild.",
  },
  {
    name: "Sasha Reyes",
    role: "Founding Eng · Anthropic",
    quote:
      "It feels like Linear meets Cursor meets Vercel — calm, fast, and obviously built by people who care.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Field reports"
          title={
            <>
              Engineers stop dreading{" "}
              <span className="text-gradient">week one.</span>
            </>
          }
          description="Real teams, real metrics. Onboardr ships real outcomes — not vibes."
        />
      </div>

      <div className="relative mt-12 space-y-5">
        <Marquee speed="slow" pauseOnHover>
          {QUOTES.slice(0, 3).map((q) => (
            <QuoteCard key={q.name} {...q} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover>
          {QUOTES.slice(3, 6).map((q) => (
            <QuoteCard key={q.name} {...q} />
          ))}
        </Marquee>
      </div>

      <div className="container mt-16">
        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: "21d → 4d", l: "ramp-up" },
              { v: "94%", l: "starter PRs merged" },
              { v: "9.6/10", l: "engineer NPS" },
              { v: "0", l: "stale wiki pages" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-white/[0.06] bg-card/30 p-5 text-center backdrop-blur-xl"
              >
                <div className="font-display text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">
                  {s.v}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function QuoteCard({
  name,
  role,
  quote,
}: {
  name: string;
  role: string;
  quote: string;
}) {
  return (
    <TiltCard intensity={6} className="w-[420px] shrink-0">
      <GlassCard className="h-full p-6">
        <p className="text-sm leading-relaxed text-foreground/90">"{quote}"</p>
        <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-neural-500 to-plasma-500 text-xs font-semibold">
            {name
              .split(" ")
              .map((p) => p[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div>
            <div className="text-sm font-medium">{name}</div>
            <div className="text-[11px] text-muted-foreground">{role}</div>
          </div>
        </div>
      </GlassCard>
    </TiltCard>
  );
}
