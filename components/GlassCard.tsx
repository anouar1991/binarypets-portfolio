"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef, useEffect, useState } from "react";

interface GlassCardProps {
  /** Content to display inside the card */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Maximum tilt angle in degrees (default: 15) */
  maxTilt?: number;
  /** Tilt spring stiffness (higher = snappier) */
  tiltStiffness?: number;
  /** Tilt spring damping (higher = less bounce) */
  tiltDamping?: number;
  /** Enable/disable gloss effect (default: true) */
  showGloss?: boolean;
  /** Card background color/opacity (default: semi-transparent space-blue) */
  bgColor?: string;
  /** Blur intensity for glass effect (default: 12) */
  blurPx?: number;
}

/**
 * A glass-morphism card component with 3D tilt effect on hover.
 * Uses Framer Motion for smooth spring-based animations.
 * The card tilts toward the cursor position and includes a moving gloss reflection.
 *
 * @example
 * <GlassCard>
 *   <h3>Agent Name</h3>
 *   <p>Description of the agent's capabilities</p>
 * </GlassCard>
 */
export default function GlassCard({
  children,
  className = "",
  maxTilt = 15,
  tiltStiffness = 300,
  tiltDamping = 20,
  showGloss = true,
  bgColor = "rgba(10, 22, 40, 0.6)",
  blurPx = 12,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Detect if device supports hover (non-touch device)
  const [supportsHover, setSupportsHover] = useState(true);

  useEffect(() => {
    // Check if the device supports hover using media query
    const hoverQuery = window.matchMedia('(hover: hover)');
    setSupportsHover(hoverQuery.matches);

    // Listen for changes (e.g., if user connects a mouse to tablet)
    const handleChange = (e: MediaQueryListEvent) => setSupportsHover(e.matches);
    hoverQuery.addEventListener('change', handleChange);
    return () => hoverQuery.removeEventListener('change', handleChange);
  }, []);

  // Motion values for smooth cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring-animated rotation values
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: tiltStiffness,
    damping: tiltDamping,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: tiltStiffness,
    damping: tiltDamping,
  });

  // Transform cursor position for gloss effect (percentage-based)
  const glossX = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const glossY = useTransform(mouseY, [-0.5, 0.5], [0, 100]);

  /**
   * Handle mouse movement over the card.
   * Calculates relative position (-0.5 to 0.5) from card center.
   * Only applies tilt on devices that support hover (non-touch).
   */
  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    // Skip tilt effect on touch devices
    if (!supportsHover || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate position relative to card center (-0.5 to 0.5)
    const x = (event.clientX - rect.left) / width - 0.5;
    const y = (event.clientY - rect.top) / height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  }

  /**
   * Reset card rotation when mouse leaves.
   */
  function handleMouseLeave() {
    // Skip if tilt was never applied
    if (!supportsHover) return;
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden rounded-2xl border border-white/10 ${className}`}
      style={{
        backgroundColor: bgColor,
        backdropFilter: `blur(${blurPx}px)`,
        WebkitBackdropFilter: `blur(${blurPx}px)`,
        perspective: 1000,
        transformStyle: "preserve-3d",
        // GPU acceleration hint for 3D transforms - only on hover devices
        willChange: supportsHover ? 'transform' : 'auto',
        // Only apply tilt rotation on devices that support hover (non-touch)
        ...(supportsHover ? { rotateX, rotateY } : {}),
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // Scale on hover for desktop, subtle tap feedback for touch devices
      whileHover={supportsHover ? { scale: 1.02 } : undefined}
      whileTap={!supportsHover ? { scale: 0.98 } : undefined}
      transition={{ scale: { duration: 0.2 } }}
    >
      {/* Gloss/shine overlay that follows cursor */}
      {showGloss && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: useTransform(
              [glossX, glossY],
              ([x, y]) =>
                `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)`
            ),
          }}
        />
      )}

      {/* Subtle border glow effect */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-electric-cyan/10 via-transparent to-coral/10 opacity-50" />

      {/* Card content */}
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}
