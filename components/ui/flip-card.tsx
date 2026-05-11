"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  height?: string;
  trigger?: "hover" | "click";
}

/**
 * 3D flip card. We belt-and-suspender the cull: `backface-visibility: hidden` does
 * the visual job in Chrome/Firefox, but Safari drops it whenever an inner child has
 * `overflow: hidden` plus a transformed descendant (e.g. our TiltCard fronts) — the
 * stacking context swallows the cull and the front bleeds through mirrored.
 *
 * The opacity toggle below kicks in instantly but with a 0.35s delay (half of the
 * 0.7s rotation), so each face's opacity flips at exactly the 90° crossover where
 * it's already perpendicular to the camera. Visually identical to a clean cull;
 * structurally guaranteed to hide the inactive face.
 */
export function FlipCard({
  front,
  back,
  className,
  height = "h-[320px]",
  trigger = "hover",
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const flip = trigger === "hover"
    ? { onMouseEnter: () => setFlipped(true), onMouseLeave: () => setFlipped(false) }
    : { onClick: () => setFlipped((f) => !f) };

  const faceBase: React.CSSProperties = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    transition: "opacity 0s linear 0.35s",
  };

  return (
    <div
      className={cn("perspective-2000", height, className)}
      {...flip}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl"
          style={{
            ...faceBase,
            transform: "rotateY(0deg) translateZ(0.01px)",
            opacity: flipped ? 0 : 1,
            pointerEvents: flipped ? "none" : "auto",
          }}
        >
          {front}
        </div>
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl"
          style={{
            ...faceBase,
            transform: "rotateY(180deg) translateZ(0.01px)",
            opacity: flipped ? 1 : 0,
            pointerEvents: flipped ? "auto" : "none",
          }}
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
}
