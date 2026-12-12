"use client";

// Adapted from Great UI BlurScrollReveal for semantic table rows.
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function BlurScrollReveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return reduced ? <tr>{children}</tr> : <RevealRow>{children}</RevealRow>;
}

function RevealRow({ children }: { children: ReactNode }) {
  const target = useRef<HTMLTableRowElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "start 0.9"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(3px)", "blur(0px)"]);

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
