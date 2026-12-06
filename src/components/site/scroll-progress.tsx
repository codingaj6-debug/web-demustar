"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin gold reading-progress bar pinned above the page.
 *
 * This deliberately avoids `useReducedMotion()`: it returns `null` on the server
 * and a boolean on the client, so branching on it during render changes the
 * markup and breaks hydration. The reduced-motion case is handled by the
 * `motion-reduce:hidden` utility instead, which needs no JavaScript at all.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gold motion-reduce:hidden"
    />
  );
}
