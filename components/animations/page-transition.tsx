"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Route-level transition. Tuned for **perceived snap**, not theatricality:
 *
 * - `mode="popLayout"` lets the exiting and entering page overlap. `mode="wait"`
 *   forces a full exit before enter, which is the single biggest cause of route
 *   changes feeling laggy.
 * - No filter/blur. Animating `filter` retriggers paint of every descendant under
 *   a `backdrop-filter`, and the page already contains many of those. Opacity +
 *   a small translate is GPU-only and indistinguishable at 220ms.
 * - Honors `prefers-reduced-motion` — no transform at all, just a fast crossfade.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const initial = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: 12 };
  const animate = reduce
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };
  const exit = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: -6 };

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.main
        key={pathname}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{ duration: reduce ? 0.18 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative will-change-[transform,opacity]"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
