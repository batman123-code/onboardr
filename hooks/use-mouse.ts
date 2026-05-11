"use client";

import { useEffect, useRef, useState } from "react";

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMouse(elementRef?: React.RefObject<HTMLElement | null>) {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = elementRef?.current;
      if (target) {
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setPosition({
          x,
          y,
          normalizedX: rect.width ? (x / rect.width) * 2 - 1 : 0,
          normalizedY: rect.height ? (y / rect.height) * 2 - 1 : 0,
        });
      } else {
        const { innerWidth, innerHeight } = window;
        setPosition({
          x: e.clientX,
          y: e.clientY,
          normalizedX: (e.clientX / innerWidth) * 2 - 1,
          normalizedY: (e.clientY / innerHeight) * 2 - 1,
        });
      }
    };

    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, [elementRef]);

  return position;
}

export function useMouseSpring(
  elementRef: React.RefObject<HTMLElement | null>,
  damping = 0.12
) {
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      target.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      target.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * damping;
      current.current.y += (target.current.y - current.current.y) * damping;
      setSmooth({ x: current.current.x, y: current.current.y });
      raf.current = requestAnimationFrame(tick);
    };

    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [elementRef, damping]);

  return smooth;
}
