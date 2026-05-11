"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  className?: string;
  intensity?: "soft" | "default" | "strong";
}

export function AuroraBackground({
  className,
  intensity = "default",
}: AuroraBackgroundProps) {
  const opacity = intensity === "soft" ? 0.4 : intensity === "strong" ? 0.85 : 0.6;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      <motion.div
        animate={{
          x: ["-10%", "12%", "-10%"],
          y: ["-8%", "8%", "-8%"],
        }}
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        style={{ opacity }}
        className="absolute -top-1/3 left-1/3 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.55),transparent)] blur-3xl"
      />
      <motion.div
        animate={{
          x: ["8%", "-12%", "8%"],
          y: ["6%", "-6%", "6%"],
        }}
        transition={{ duration: 26, ease: "easeInOut", repeat: Infinity }}
        style={{ opacity }}
        className="absolute -bottom-1/3 right-0 h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(closest-side,rgba(217,70,239,0.45),transparent)] blur-3xl"
      />
      <motion.div
        animate={{
          x: ["-6%", "10%", "-6%"],
          y: ["10%", "-10%", "10%"],
        }}
        transition={{ duration: 30, ease: "easeInOut", repeat: Infinity }}
        style={{ opacity: opacity * 0.85 }}
        className="absolute -bottom-1/4 left-0 h-[45vh] w-[45vh] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.4),transparent)] blur-3xl"
      />
      <div className="absolute inset-0 bg-background/30" />
      <div className="absolute inset-0 noise" />
    </div>
  );
}
