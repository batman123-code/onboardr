"use client";

import { useEffect, useRef } from "react";

export function CursorTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window === "undefined") return;

    // Bail on touch + reduced-motion. The trail is pure cosmetic — never run the
    // rAF loop when the user can't see it or won't appreciate it.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let running = false;
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const tick = () => {
      // Inertial follow. Clamp to skip work when we're already on target.
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        running = false;
        raf = 0;
        return;
      }
      current.x += dx * 0.18;
      current.y += dy * 0.18;
      node.style.transform = `translate3d(${current.x - 14}px, ${current.y - 14}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      node.style.opacity = "1";
      ensureRunning();
    };

    const leave = () => {
      node.style.opacity = "0";
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
        raf = 0;
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen transition-opacity duration-300 will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(217,70,239,0.45), rgba(99,102,241,0.35) 45%, transparent 70%)",
        filter: "blur(8px)",
      }}
    />
  );
}
