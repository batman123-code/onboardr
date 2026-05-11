"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Home, ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A small, always-accessible affordance pinned to the top-right that does the
 * smart thing depending on context:
 *
 * - **Off the homepage:** routes to `/` (with prefetch) — labelled "Home".
 * - **On the homepage:** scrolls smoothly to the top — labelled "Top". Only
 *   appears once the user has scrolled past the first viewport so it never
 *   competes with the hero.
 *
 * Magnetic hover engages only on fine pointers; on touch the surface is a flat
 * tap target. `prefers-reduced-motion` strips the float loop and translate.
 */
export function FloatingHomeButton() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const isHome = pathname === "/";
  const [revealed, setRevealed] = useState(!isHome);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Only hide-until-scrolled on the homepage. Other routes show immediately.
  useEffect(() => {
    if (!isHome) {
      setRevealed(true);
      return;
    }
    const onScroll = () => {
      setRevealed(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Magnetic hover — fine pointers only, transform-only, scoped to the chip.
  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const node = wrapRef.current;
    if (!node) return;

    let raf = 0;
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const tick = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        node.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
        raf = 0;
        return;
      }
      current.x += dx * 0.18;
      current.y += dy * 0.18;
      node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 110;
      if (dist > radius) {
        target = { x: 0, y: 0 };
      } else {
        const f = (1 - dist / radius) * 8;
        target = { x: (dx / dist || 0) * f, y: (dy / dist || 0) * f };
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      target = { x: 0, y: 0 };
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  // Prefetch home so the route swap is instant.
  useEffect(() => {
    if (!isHome) router.prefetch("/");
  }, [isHome, router]);

  const handle = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const Icon = isHome ? ArrowUp : Home;
  const label = isHome ? "Top" : "Home";

  return (
    <AnimatePresence>
      {revealed && (
        <motion.div
          ref={wrapRef}
          initial={{ opacity: 0, scale: 0.9, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed right-4 top-4 z-[55] sm:right-6 sm:top-6"
        >
          <Link
            href="/"
            onClick={handle}
            aria-label={isHome ? "Scroll to top" : "Return to home"}
            className={cn(
              "group pointer-events-auto relative inline-flex items-center gap-2 rounded-full",
              "border border-white/[0.08] bg-background/60 px-3.5 py-2 text-xs font-medium",
              "text-foreground/85 backdrop-blur-xl transition-colors",
              "hover:text-foreground focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            )}
          >
            {/* Glow ring — pure CSS, no JS, no animation cost when idle. */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300",
                "group-hover:opacity-100"
              )}
              style={{
                background:
                  "radial-gradient(60% 100% at 50% 50%, rgba(165,180,252,0.35), transparent 70%)",
                filter: "blur(10px)",
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                boxShadow:
                  "0 0 0 1px rgba(165,180,252,0.35), 0 18px 50px -18px rgba(99,102,241,0.65)",
              }}
            />
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-neural-500/40 to-plasma-500/30">
              <Icon className="h-3 w-3" />
            </span>
            <span className="relative">{label}</span>
            <span className="relative ml-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55 sm:inline">
              {isHome ? "↑" : "/"}
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
