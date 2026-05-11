"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  pulse: number;
}

interface NeuralBackgroundProps {
  density?: number;
  linkRadius?: number;
  className?: string;
  glow?: boolean;
}

/**
 * Animated mesh of drifting nodes connected by short-range links. Several deliberate
 * perf decisions:
 *
 * 1. **Pauses when offscreen** (IntersectionObserver) and **when the tab is hidden**
 *    (visibilitychange). The main bill on this canvas is the O(n²) link pass, so
 *    not running it when nobody can see it is the biggest single win.
 * 2. **Reuses one stroke style per frame** instead of creating a CanvasGradient per
 *    edge — gradient creation is one of the most expensive 2D ops, and per-edge
 *    gradients are visually indistinguishable here from a single stroke at the
 *    averaged distance falloff.
 * 3. **Caps node count** to a perceptual ceiling and **bails entirely on reduced
 *    motion**, rendering nothing rather than freezing a half-formed frame.
 */
export function NeuralBackground({
  density = 0.00007,
  linkRadius = 140,
  className,
  glow = true,
}: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let raf = 0;
    let running = false;
    let onScreen = true;
    let mouse = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;

    // Adaptive cap: low-end machines get a lighter mesh.
    type NavigatorLike = Navigator & { hardwareConcurrency?: number };
    const cores = (navigator as NavigatorLike).hardwareConcurrency ?? 8;
    const NODE_CEILING = cores <= 4 ? 70 : 110;
    const NODE_FLOOR = 30;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(
        NODE_FLOOR,
        Math.min(NODE_CEILING, Math.floor(width * height * density))
      );
      nodes = Array.from({ length: count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        baseRadius: 0.6 + Math.random() * 1.6,
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Integrate motion + cursor repulsion in one pass.
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 19600) {
          // 140²
          const dist = Math.sqrt(distSq) || 1;
          const f = (140 - dist) / 140;
          n.x -= (dx / dist) * f * 0.6;
          n.y -= (dy / dist) * f * 0.6;
        }
      }

      // Single stroke style for the whole link pass — cheaper than per-edge gradients
      // and visually identical at this density / opacity.
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(186,196,255,0.18)";
      ctx.beginPath();
      const linkSq = linkRadius * linkRadius;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkSq) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.stroke();

      // Nodes — glow first as a single fill style, then crisp center dots.
      if (glow) {
        for (const n of nodes) {
          const r = n.baseRadius + Math.sin(n.pulse) * 0.6;
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 6);
          grad.addColorStop(0, "rgba(196,181,253,0.7)");
          grad.addColorStop(1, "rgba(99,102,241,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = "rgba(224,231,255,0.95)";
      ctx.beginPath();
      for (const n of nodes) {
        const r = n.baseRadius + Math.sin(n.pulse) * 0.6;
        ctx.moveTo(n.x + r, n.y);
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      }
      ctx.fill();

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (onScreen) start();
    };

    // IntersectionObserver pauses the rAF loop when the canvas is fully scrolled
    // away — eliminates background CPU on long pages.
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize, { passive: true });
    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, linkRadius, glow]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={
        "pointer-events-auto absolute inset-0 h-full w-full " + (className ?? "")
      }
    />
  );
}
