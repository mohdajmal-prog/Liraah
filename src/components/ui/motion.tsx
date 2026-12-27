"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Scroll reveal that can never leave content stranded invisible.
 *
 * Elements are visible by default. Only after mount, and only if the element
 * starts below the fold (and the visitor has not asked for reduced motion),
 * do we arm the hidden state and let IntersectionObserver release it. If JS
 * fails, if the observer never fires, or if motion is reduced, content stays
 * readable.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.65,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      setArmed(true);
    }
  }, []);

  const hidden = armed && !inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={{
        duration,
        ease: EASE,
        delay: hidden ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Backwards-compatible alias used by older sections. */
export function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal className={className} delay={delay}>
      {children}
    </Reveal>
  );
}
