import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { OnboardingTimeline } from "@/components/sections/onboarding-timeline";
import { SuggestedPRs } from "@/components/sections/suggested-prs";
import { ArchitecturePreview } from "@/components/sections/architecture-preview";
import { RepoChat } from "@/components/sections/repo-chat";

export const metadata: Metadata = { title: "Demo" };
export const dynamic = "force-dynamic";

export default function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Live demo · acme/api"
        title={
          <>
            A real onboarding session <span className="text-gradient">on a real repo.</span>
          </>
        }
        description="This is what week one looks like with Onboardr. Ramp-up plan, repo-aware chat, dependency atlas, and starter PRs — all on one calm surface."
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="cyber">12,402 files indexed</Badge>
          <Badge variant="outline">4 services · 18,402 edges</Badge>
          <Badge variant="success">90s first index</Badge>
        </div>
      </PageHero>

      <section className="relative pt-10">
        <div className="container grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <GlassCard className="p-0">
              <RepoChat />
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <OnboardingTimeline />
          </Reveal>

          <Reveal className="lg:col-span-12">
            <SuggestedPRs />
          </Reveal>
        </div>
      </section>

      <ArchitecturePreview />

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Under the hood"
            title={
              <>
                Indexed in 90 seconds. <span className="text-gradient">Reasoning forever.</span>
              </>
            }
            description="What you see above is rendered from a deterministic transcript so the demo stays fast. Connect your own repo to make it live."
          />
          <Reveal className="mt-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              {[
                { v: "12,402", l: "files indexed" },
                { v: "18,402", l: "graph edges" },
                { v: "1.4M", l: "embeddings" },
                { v: "94%", l: "answer cite-rate" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl border border-white/[0.06] bg-card/30 p-5 text-center backdrop-blur-xl"
                >
                  <div className="font-display text-3xl font-semibold tracking-tight text-gradient">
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
    </>
  );
}
