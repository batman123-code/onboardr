import type { Metadata } from "next";
import { Sparkles, FlaskConical, Telescope, Atom, Wand2, Workflow } from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Labs" };
export const dynamic = "force-dynamic";

const EXPERIMENTS = [
  {
    icon: FlaskConical,
    title: "Latent codebase search",
    body: "Query natural language. Onboardr returns symbols, contracts, and design docs ranked by intent.",
    status: "alpha",
  },
  {
    icon: Telescope,
    title: "Architecture forecasting",
    body: "Onboardr predicts likely refactors based on coupling, churn, and incident history.",
    status: "alpha",
  },
  {
    icon: Atom,
    title: "Refactor maps",
    body: "Visualize the blast radius of a refactor before opening the PR.",
    status: "beta",
  },
  {
    icon: Wand2,
    title: "Magic onboarding",
    body: "Drop a hire's resume in. Onboardr proposes a multi-week plan, paired with concrete tickets.",
    status: "beta",
  },
  {
    icon: Workflow,
    title: "Postmortem author",
    body: "From git timeline + Slack incidents, draft an honest, balanced post-incident review.",
    status: "research",
  },
  {
    icon: Sparkles,
    title: "Repo personality",
    body: "Detect the implicit style of your codebase. Generate a 'house style' guide automatically.",
    status: "research",
  },
];

export default function LabsPage() {
  return (
    <>
      <PageHero
        eyebrow="Labs"
        title={
          <>
            Experiments at the <span className="text-gradient">edge of the engine.</span>
          </>
        }
        description="Ideas we're testing in the open. Some will become products, some will quietly retire. All of them help us think bigger."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">Open notebook</Badge>
          <Badge variant="outline">Live experiments</Badge>
          <Badge variant="success">Some will ship</Badge>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="In flight"
            title={
              <>
                Six experiments. <span className="text-gradient">Three categories.</span>
              </>
            }
            description="alpha · beta · research. We ship what works, and we publish what we learn from what doesn't."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIMENTS.map((e, i) => (
              <Reveal key={e.title} delay={(i % 3) * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.06] bg-card/30 p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <e.icon className="h-4 w-4 text-primary" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
                        exp · 0{i + 1}
                      </span>
                    </div>
                    <Badge
                      variant={
                        e.status === "alpha"
                          ? "glow"
                          : e.status === "beta"
                            ? "outline"
                            : "default"
                      }
                      className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    >
                      {e.status}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {e.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {e.body}
                  </p>
                  <div className="pointer-events-none absolute inset-px rounded-[22px] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(217,70,239,0.14),transparent_60%)] opacity-0 transition group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
