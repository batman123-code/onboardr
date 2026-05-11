"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function OrbitalRings({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center",
        className
      )}
    >
      {[0.6, 0.8, 1, 1.25, 1.5].map((scale, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 0.5, scale }}
          transition={{ delay: i * 0.18, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute aspect-square w-[60vmin] rounded-full border border-white/[0.06]"
          style={{
            boxShadow: i === 2 ? "0 0 80px -20px rgba(99,102,241,0.4)" : undefined,
          }}
        />
      ))}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute h-[60vmin] w-[60vmin] rounded-full"
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-neural-300 shadow-[0_0_20px_rgba(165,180,252,0.8)]" />
        <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-plasma-400 shadow-[0_0_20px_rgba(232,121,249,0.8)]" />
        <span className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-glow shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
      </motion.div>
    </div>
  );
}
