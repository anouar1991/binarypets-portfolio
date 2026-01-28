"use client";

import { motion, HTMLMotionProps, Variants } from "framer-motion";
import { ReactNode } from "react";

/**
 * Predefined animation variants for common scroll-triggered animations.
 * All variants use initial opacity: 1 with transform changes to prevent layout shift.
 */
const animationVariants: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -24 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  },
};

interface AnimateOnScrollProps {
  /** Content to animate */
  children: ReactNode;
  /** Animation variant preset */
  variant?: keyof typeof animationVariants;
  /** Custom animation variants (overrides variant preset) */
  customVariants?: Variants;
  /** Animation duration in seconds */
  duration?: number;
  /** Animation delay in seconds */
  delay?: number;
  /** Amount of element that must be visible to trigger (0-1) */
  threshold?: number;
  /** Only animate once (default: true) */
  once?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** HTML element to render (default: div) */
  as?: "div" | "section" | "article" | "aside" | "span" | "li" | "p";
  /** Additional motion props - uses any to support all element types */
  motionProps?: Record<string, unknown>;
}

/**
 * A reusable wrapper component that animates children when they scroll into view.
 * Uses Framer Motion's whileInView for performant viewport detection.
 *
 * @example
 * // Basic fade-up animation
 * <AnimateOnScroll>
 *   <div>This content fades up when scrolled into view</div>
 * </AnimateOnScroll>
 *
 * @example
 * // Delayed slide from left
 * <AnimateOnScroll variant="fadeLeft" delay={0.2} duration={0.6}>
 *   <Card>...</Card>
 * </AnimateOnScroll>
 */
export default function AnimateOnScroll({
  children,
  variant = "fadeUp",
  customVariants,
  duration = 0.5,
  delay = 0,
  threshold = 0.1,
  once = true,
  className = "",
  as = "div",
  motionProps = {},
}: AnimateOnScrollProps) {
  const Component = motion[as];
  const variants = customVariants || animationVariants[variant];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={variants}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Smooth cubic bezier
      }}
      className={className}
      // Removed persistent will-change - Framer Motion uses GPU-accelerated transforms
      // internally. Persistent will-change can actually hurt performance by consuming
      // extra GPU memory on many elements.
      {...motionProps}
    >
      {children}
    </Component>
  );
}

/**
 * Stagger container for animating multiple children with delays.
 * Use with AnimateOnScroll children for coordinated animations.
 */
interface StaggerContainerProps {
  children: ReactNode;
  /** Delay between each child animation (seconds) */
  staggerDelay?: number;
  /** Initial delay before first animation (seconds) */
  initialDelay?: number;
  /** Only animate once (default: true) */
  once?: boolean;
  /** Amount of element that must be visible to trigger (0-1) */
  threshold?: number;
  /** Additional CSS classes */
  className?: string;
  /** HTML element to render (default: div) */
  as?: "div" | "section" | "ul" | "ol";
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  initialDelay = 0,
  once = true,
  threshold = 0.1,
  className = "",
  as = "div",
}: StaggerContainerProps) {
  const Component = motion[as];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  };

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Pre-styled child for use inside StaggerContainer.
 * Inherits animation trigger from parent container.
 */
interface StaggerItemProps {
  children: ReactNode;
  /** Animation variant preset */
  variant?: keyof typeof animationVariants;
  /** Custom animation variants */
  customVariants?: Variants;
  /** Animation duration in seconds */
  duration?: number;
  /** Additional CSS classes */
  className?: string;
  /** HTML element to render (default: div) */
  as?: "div" | "li" | "article" | "span";
}

export function StaggerItem({
  children,
  variant = "fadeUp",
  customVariants,
  duration = 0.5,
  className = "",
  as = "div",
}: StaggerItemProps) {
  const Component = motion[as];
  const variants = customVariants || animationVariants[variant];

  return (
    <Component
      variants={variants}
      transition={{
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
