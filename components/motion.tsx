"use client";

import { ReactNode, useRef } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  Variants,
} from "framer-motion";

// Reduced motion
// --------------
// Every component below renders the SAME markup on the server and in the
// browser. An earlier version branched on useReducedMotion() (null on the
// server, true in the browser for visitors with "reduce motion" switched
// on — Windows "Animation effects" off, iOS "Reduce Motion"): the server
// sent opacity:0, the browser then dropped the animation that would have
// faded it in, and every section stayed invisible for those visitors.
// Instead, <MotionProvider> wraps the site in MotionConfig
// reducedMotion="user": framer-motion then skips movement (slide, scale)
// for those visitors but still runs the opacity fade, so content always
// appears.

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and slides an element up as it enters the viewport. The single
 * building block used across the site for scroll-triggered reveals —
 * plays once, then stays put. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  viewportMargin = "-80px",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span" | "li";
  viewportMargin?: string;
}) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: `0px 0px ${viewportMargin} 0px` }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

/** Wraps a group of children (e.g. a grid of cards) so they cascade in
 * one after another as the group scrolls into view. Pair with
 * <StaggerItem> for each child. */
export function Stagger({
  children,
  className,
  viewportMargin = "-80px",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  viewportMargin?: string;
  as?: "div" | "ul";
}) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: `0px 0px ${viewportMargin} 0px` }}
      variants={staggerContainer}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={staggerItem}>
      {children}
    </MotionTag>
  );
}

/** Hero entrance: fades/slides content in on mount (not scroll-triggered,
 * since hero content is visible immediately on load). */
export function HeroIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Oversized watermark mark that drifts slowly as the hero section
 * scrolls past — a subtle parallax touch rather than a static decal.
 * Purely decorative, so it may differ between server and browser. */
export function ParallaxWatermark({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);

  return <motion.span ref={ref} aria-hidden className={className} style={{ y }} />;
}
