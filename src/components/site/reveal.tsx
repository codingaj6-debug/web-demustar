"use client";

import { motion } from "motion/react";

/**
 * Fade-up on scroll, triggered once per element.
 *
 * Only `transform` and `opacity` animate (never layout properties), so the page
 * does not shift.
 *
 * `useReducedMotion()` is deliberately avoided: it returns `null` during SSR and
 * a boolean on the client, so branching on it changes the markup and breaks
 * hydration. `MotionConfig reducedMotion="user"` in providers.tsx already turns
 * these transforms off for visitors who ask for reduced motion.
 */
type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
};

export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const animation = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15, margin: "0px 0px -80px 0px" },
    transition: {
      duration: 0.52,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
    "data-reveal": "",
    className,
  };

  if (as === "li") {
    return <motion.li {...animation}>{children}</motion.li>;
  }
  if (as === "section") {
    return <motion.section {...animation}>{children}</motion.section>;
  }
  return <motion.div {...animation}>{children}</motion.div>;
}
