"use client";

// Adapted from Great UI BlurScrollReveal for semantic table rows.
import { useCallback, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const listeners = new Set<() => void>();
let rafId = 0;

function flushMeasurements() {
  rafId = 0;
  for (const listener of listeners) {
    listener();
  }
}

function scheduleMeasurements() {
  if (typeof window === "undefined" || rafId) return;
  rafId = window.requestAnimationFrame(flushMeasurements);
}

function subscribeScrollMeasurements(listener: () => void) {
  if (listeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("scroll", scheduleMeasurements, { passive: true });
    window.addEventListener("resize", scheduleMeasurements, { passive: true });
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("scroll", scheduleMeasurements);
      window.removeEventListener("resize", scheduleMeasurements);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };
}

export function BlurScrollReveal({
  children,
  layoutKey,
}: {
  children: ReactNode;
  layoutKey?: string;
}) {
  const reduced = useReducedMotion();
  return reduced ? <tr>{children}</tr> : <RevealRow layoutKey={layoutKey}>{children}</RevealRow>;
}

function RevealRow({ children, layoutKey }: { children: ReactNode; layoutKey?: string }) {
  const target = useRef<HTMLTableRowElement>(null);
  const progress = useMotionValue(1);
  const opacity = useTransform(progress, [0, 1], [0.55, 1]);
  const filter = useTransform(progress, [0, 1], ["blur(10px)", "blur(0px)"]);

  const measure = useCallback(() => {
    const el = target.current;
    if (!el || typeof window === "undefined") return;
    const vh = window.innerHeight || 1;
    if (document.documentElement.scrollHeight <= vh + 1) {
      progress.set(1);
      return;
    }
    const rect = el.getBoundingClientRect();
    const end = vh;
    const start = vh * 0.9;
    const next = rect.top <= start ? 1 : rect.top >= end ? 0 : (end - rect.top) / (end - start);
    progress.set(next);
  }, [progress]);

  useEffect(() => {
    return subscribeScrollMeasurements(measure);
  }, [measure]);

  useIsomorphicLayoutEffect(() => {
    measure();
    const frame = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(frame);
  }, [measure, layoutKey]);

  return (
    <motion.tr ref={target} className="reveal-row" style={{ opacity, filter }}>
      {children}
    </motion.tr>
  );
}

/**
 * Great UI Component
 *
 * Built with React, TypeScript, Tailwind CSS, and Framer Motion.
 * Designed to be accessible, customizable, and production-ready.
 *
 * Website: https://great-ui.com
 * GitHub: https://github.com/Saurabh-2607/GreatUI
 * X (Great UI): https://x.com/GreatUIHQ
 *
 * Released under the Great UI Custom License Agreement.
 * Contributions, issues, and feature requests are always welcome.
 *
 * Author: Saurabh Sharma
 * X: https://x.com/srbh_here
 */
