import Link from "next/link";
import { Github, Twitter, Linkedin, ArrowUpRight } from "lucide-react";
import { OnboardrMark } from "@/components/layout/logo";
import { siteConfig } from "@/lib/site";

const groups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Demo", href: "/demo" },
      { label: "Architecture", href: "/architecture" },
      { label: "Visualizer", href: "/visualizer" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Experience", href: "/experience" },
      { label: "Labs", href: "/labs" },
      { label: "About", href: "/about" },
      { label: "Manifesto", href: "/about#manifesto" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/[0.06]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-40 mask-fade-y" />

      <div className="container py-20">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <OnboardrMark className="h-7 w-7" />
              <span className="font-display text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description} Built for engineering teams who refuse to lose
              another quarter to onboarding friction.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {[
                { icon: Github, href: siteConfig.github, label: "GitHub" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-foreground/70 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {group.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-foreground/80 transition hover:text-foreground"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-0.5 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              System
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>All systems operational</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-foreground/70">API uptime</span>
                <span className="font-mono text-xs text-foreground/85">99.99%</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-foreground/70">Latency p50</span>
                <span className="font-mono text-xs text-foreground/85">86&nbsp;ms</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-foreground/70">Region</span>
                <span className="font-mono text-xs text-foreground/85">global</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative mt-16 flex flex-col items-start gap-3 border-t border-white/[0.06] pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Onboardr Labs · Built with intent.</span>
          <span className="font-mono uppercase tracking-[0.2em]">
            v0.42 · neural fabric · stable
          </span>
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-8 select-none text-center text-[clamp(80px,18vw,220px)] font-display font-bold leading-none tracking-tighter text-gradient opacity-[0.06]"
        >
          ONBOARDR
        </div>
      </div>
    </footer>
  );
}
