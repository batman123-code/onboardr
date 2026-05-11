"use client";

import { useEffect, useState } from "react";

export interface AdaptivePerf {
  /** User explicitly opted out of motion. */
  reduceMotion: boolean;
  /** Coarse pointer (touch). Skip cursor-follow effects. */
  coarsePointer: boolean;
  /** Likely-low-power device. Skip canvas/3D backgrounds, lower particle counts. */
  lowEnd: boolean;
  /** Hydrated on client. SSR returns the conservative defaults so heavy effects opt in, not out. */
  ready: boolean;
}

const SAFE_DEFAULTS: AdaptivePerf = {
  reduceMotion: false,
  coarsePointer: false,
  lowEnd: false,
  ready: false,
};

/**
 * Detects user motion preferences, pointer type, and a coarse "is this a low-end machine"
 * signal so heavy effects (canvas backgrounds, 3D, shaders, blur stacks) can downgrade
 * gracefully without a config knob per consumer.
 *
 * Returns conservative defaults during SSR — `ready: false` lets callers wait for the real
 * values before mounting expensive work, so the first paint never includes a render the
 * device can't sustain.
 */
export function useAdaptivePerf(): AdaptivePerf {
  const [state, setState] = useState<AdaptivePerf>(SAFE_DEFAULTS);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqPointer = window.matchMedia("(pointer: coarse)");

    type ConnectionLike = { saveData?: boolean; effectiveType?: string };
    type NavigatorWithExtras = Navigator & {
      deviceMemory?: number;
      connection?: ConnectionLike;
    };
    const nav = navigator as NavigatorWithExtras;
    const cores = nav.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;
    const connection = nav.connection;
    const saveData = connection?.saveData === true;
    const slowNet =
      connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g";

    const lowEnd = saveData || slowNet || cores <= 4 || memory <= 4;

    const compute = (): AdaptivePerf => ({
      reduceMotion: mqMotion.matches,
      coarsePointer: mqPointer.matches,
      lowEnd,
      ready: true,
    });

    setState(compute());

    const onChange = () => setState(compute());
    mqMotion.addEventListener("change", onChange);
    mqPointer.addEventListener("change", onChange);
    return () => {
      mqMotion.removeEventListener("change", onChange);
      mqPointer.removeEventListener("change", onChange);
    };
  }, []);

  return state;
}
