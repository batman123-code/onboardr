"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, X, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OnboardrMark, OnboardrWordmark } from "@/components/layout/logo";
import { navigation, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "relative flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border border-white/[0.06] px-4 py-2 transition-all duration-500 sm:px-5",
          scrolled
            ? "glass-strong shadow-[0_20px_60px_-30px_rgba(99,102,241,0.55)]"
            : "bg-transparent"
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-full px-2 py-1 transition focus-ring"
        >
          <span className="relative">
            <span className="absolute inset-0 rounded-full bg-primary/40 blur-md transition group-hover:bg-primary/60" />
            <OnboardrMark className="relative h-7 w-7" />
          </span>
          <OnboardrWordmark />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={cn(
                    "relative z-10 inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium transition-colors focus-ring",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              <span className="text-xs">Star</span>
            </a>
          </Button>
          <Button asChild size="sm" variant="gradient" className="hidden sm:inline-flex">
            <Link href="/demo">
              <Sparkles className="h-4 w-4" />
              Launch demo
            </Link>
          </Button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/80 transition hover:bg-white/[0.04] focus-ring lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute left-4 right-4 top-[68px] rounded-3xl border border-white/[0.06] glass-strong p-3 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-foreground/80 transition hover:bg-white/[0.04] hover:text-foreground"
                  >
                    {item.name}
                    <span className="text-xs text-muted-foreground">↗</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Button asChild variant="gradient" className="w-full">
                  <Link href="/demo">
                    <Sparkles className="h-4 w-4" />
                    Launch demo
                  </Link>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
