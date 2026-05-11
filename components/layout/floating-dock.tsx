"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Boxes,
  Compass,
  Flame,
  Home,
  Layers,
  ScanFace,
  Sparkles,
  Workflow,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/features", label: "Features", icon: Layers },
  { href: "/demo", label: "Demo", icon: Sparkles },
  { href: "/architecture", label: "Architecture", icon: Workflow },
  { href: "/experience", label: "Experience", icon: Compass },
  { href: "/visualizer", label: "Visualizer", icon: Boxes },
  { href: "/labs", label: "Labs", icon: Flame },
  { href: "/about", label: "About", icon: ScanFace },
];

export function FloatingDock() {
  const mouseX = useMotionValue<number>(Number.POSITIVE_INFINITY);
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
      className="fixed inset-x-0 bottom-6 z-40 hidden justify-center md:flex"
    >
      <div className="flex items-end gap-2 rounded-full border border-white/[0.06] glass-strong px-3 py-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
        {ITEMS.map((item) => (
          <DockIcon
            key={item.href}
            mouseX={mouseX}
            href={item.href}
            label={item.label}
            active={pathname === item.href}
            Icon={item.icon}
          />
        ))}
      </div>
    </motion.div>
  );
}

interface DockIconProps {
  mouseX: MotionValue<number>;
  href: string;
  label: string;
  active: boolean;
  Icon: React.ComponentType<{ className?: string }>;
}

function DockIcon({ mouseX, href, label, active, Icon }: DockIconProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-110, 0, 110], [40, 60, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 220, damping: 16 });

  return (
    <Link
      ref={ref}
      href={href}
      className="group relative"
      aria-label={label}
    >
      <motion.div
        style={{ width, height: width }}
        className={cn(
          "flex aspect-square items-center justify-center rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur transition-colors",
          active && "border-primary/40 bg-primary/10 shadow-glow"
        )}
      >
        <Icon
          className={cn(
            "h-4 w-4 text-foreground/70 transition group-hover:text-foreground",
            active && "text-foreground"
          )}
        />
      </motion.div>
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/[0.06] bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-foreground/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
        {label}
      </span>
    </Link>
  );
}
