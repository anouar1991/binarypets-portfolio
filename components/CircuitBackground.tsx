"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/**
 * CircuitBackground - An SVG background layer with circuit lines that draw themselves
 * as the user scrolls down the page, with animated data packets traveling along paths.
 *
 * Architecture:
 * - Uses Framer Motion's useScroll to track page scroll position (0-1)
 * - useTransform maps scroll position to pathLength (0 → 1) for drawing effect
 * - useSpring adds smooth easing to prevent jittery animations
 * - Fixed positioning ensures background stays behind content
 * - pointer-events: none allows clicks through to interactive content
 * - Data packets use CSS offset-path animation to travel along circuit lines
 *
 * The circuit paths are designed to visually "connect" the page sections:
 * - Hero → Services (top-left to mid-left)
 * - Services → Case Studies (mid-left branching right)
 * - Case Studies → Demo (center, flowing down)
 * - Demo → Contact (bottom convergence)
 */

// Path definitions for reuse in both SVG rendering and CSS offset-path
const CIRCUIT_PATHS = {
  path1: `M 150 100 L 150 400 Q 150 450 200 450 L 400 450 Q 450 450 450 500 L 450 800`,
  path2: `M 1770 300 L 1770 600 Q 1770 650 1720 650 L 1500 650 Q 1450 650 1450 700 L 1450 1000`,
  path3: `M 450 800 Q 450 850 500 850 L 900 850 Q 950 850 950 900 L 950 1200 Q 950 1250 1000 1250 L 1450 1250`,
  path4: `M 200 1000 L 200 1400 Q 200 1450 250 1450 L 600 1450 Q 650 1450 650 1500 L 650 1800`,
  path5: `M 950 1500 L 950 2000 Q 950 2050 1000 2050 L 1200 2050 Q 1250 2050 1250 2100 L 1250 2400 Q 1250 2450 1200 2450 L 950 2450`,
  path6: `M 650 1800 Q 650 1850 700 1850 L 900 1850 Q 950 1850 950 1900 L 950 2800 Q 950 2850 900 2850 L 600 2850 Q 550 2850 550 2900 L 550 3200`,
};

// Data packet configuration for each path
interface PacketConfig {
  path: keyof typeof CIRCUIT_PATHS;
  duration: number;   // Animation duration in seconds
  delay: number;      // Start delay in seconds
  size: number;       // Dot radius
  opacity: number;    // Base opacity
}

const PACKET_CONFIGS: PacketConfig[] = [
  // Path 1: 2 packets at different speeds
  { path: "path1", duration: 3, delay: 0, size: 4, opacity: 0.9 },
  { path: "path1", duration: 3, delay: 1.5, size: 3, opacity: 0.7 },
  // Path 2: 2 packets
  { path: "path2", duration: 3.5, delay: 0.5, size: 4, opacity: 0.85 },
  { path: "path2", duration: 3.5, delay: 2, size: 3, opacity: 0.6 },
  // Path 3: 2 packets (longer path, slower)
  { path: "path3", duration: 4, delay: 0.3, size: 5, opacity: 0.9 },
  { path: "path3", duration: 4, delay: 2.3, size: 3, opacity: 0.65 },
  // Path 4: 2 packets
  { path: "path4", duration: 3.2, delay: 0.8, size: 4, opacity: 0.8 },
  { path: "path4", duration: 3.2, delay: 2.4, size: 3, opacity: 0.55 },
  // Path 5: 2 packets (longer path)
  { path: "path5", duration: 4.5, delay: 0, size: 5, opacity: 0.9 },
  { path: "path5", duration: 4.5, delay: 2.2, size: 4, opacity: 0.7 },
  // Path 6: 3 packets (longest path, most visual activity)
  { path: "path6", duration: 5, delay: 0.2, size: 5, opacity: 0.9 },
  { path: "path6", duration: 5, delay: 1.8, size: 4, opacity: 0.75 },
  { path: "path6", duration: 5, delay: 3.5, size: 3, opacity: 0.6 },
];

export default function CircuitBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Detect mobile/low-power devices to reduce animation complexity
  const [isLowPowerDevice, setIsLowPowerDevice] = useState(false);

  useEffect(() => {
    // Check for mobile or low-power device
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsLowPowerDevice(isMobile || prefersReducedMotion);
  }, []);

  // Track overall page scroll progress (0 at top, 1 at bottom)
  const { scrollYProgress } = useScroll();

  // Smooth spring animation for less jittery drawing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Map scroll progress to path drawing
  // Each path starts drawing at different scroll points for staggered effect
  const path1Length = useTransform(smoothProgress, [0, 0.4], [0, 1]);
  const path2Length = useTransform(smoothProgress, [0.1, 0.5], [0, 1]);
  const path3Length = useTransform(smoothProgress, [0.2, 0.6], [0, 1]);
  const path4Length = useTransform(smoothProgress, [0.3, 0.7], [0, 1]);
  const path5Length = useTransform(smoothProgress, [0.4, 0.8], [0, 1]);
  const path6Length = useTransform(smoothProgress, [0.5, 0.9], [0, 1]);

  // Opacity fades in as user starts scrolling
  const opacity = useTransform(smoothProgress, [0, 0.05, 0.9, 1], [0.3, 0.6, 0.6, 0.3]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
      style={{
        // GPU acceleration hint for the fixed background layer
        willChange: 'opacity',
        // Promote to own compositing layer
        transform: 'translateZ(0)',
      }}
    >
      <motion.svg
        viewBox="0 0 1920 4000"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full"
        style={{ opacity }}
      >
        {/* Circuit nodes (connection points) */}
        <defs>
          {/* Glow filter for Electric Cyan effect - reduced blur on mobile for performance */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={isLowPowerDevice ? "1.5" : "2.5"} result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Simple glow for data packets - less expensive than the path glow */}
          <filter id="packetGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={isLowPowerDevice ? "1" : "2"} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle gradient for path variation */}
          <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Path 1: Left vertical spine - Hero to Services */}
        <motion.path
          d={CIRCUIT_PATHS.path1}
          stroke="#00d4ff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path1Length,
            opacity: 0.6,
          }}
        />

        {/* Path 2: Right side branch - Services area */}
        <motion.path
          d={CIRCUIT_PATHS.path2}
          stroke="#00d4ff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path2Length,
            opacity: 0.5,
          }}
        />

        {/* Path 3: Central connection - Services to Case Studies */}
        <motion.path
          d={CIRCUIT_PATHS.path3}
          stroke="#00d4ff"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path3Length,
            opacity: 0.5,
          }}
        />

        {/* Path 4: Left branch - Case Studies area */}
        <motion.path
          d={CIRCUIT_PATHS.path4}
          stroke="#00d4ff"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path4Length,
            opacity: 0.4,
          }}
        />

        {/* Path 5: Center spine - Demo section */}
        <motion.path
          d={CIRCUIT_PATHS.path5}
          stroke="#00d4ff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path5Length,
            opacity: 0.5,
          }}
        />

        {/* Path 6: Convergence - Demo to Contact */}
        <motion.path
          d={CIRCUIT_PATHS.path6}
          stroke="#00d4ff"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          filter={isLowPowerDevice ? undefined : "url(#glow)"}
          style={{
            pathLength: path6Length,
            opacity: 0.4,
          }}
        />

        {/* Connection nodes - small circles at junction points */}
        <motion.circle
          cx="150"
          cy="100"
          r="4"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0, 0.1], [0, 1]) }}
        />
        <motion.circle
          cx="450"
          cy="800"
          r="5"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0.15, 0.25], [0, 1]) }}
        />
        <motion.circle
          cx="1450"
          cy="1000"
          r="4"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0.2, 0.3], [0, 1]) }}
        />
        <motion.circle
          cx="950"
          cy="1500"
          r="6"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0.35, 0.45], [0, 1]) }}
        />
        <motion.circle
          cx="650"
          cy="1800"
          r="5"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0.45, 0.55], [0, 1]) }}
        />
        <motion.circle
          cx="550"
          cy="3200"
          r="6"
          fill="#00d4ff"
          filter="url(#glow)"
          style={{ opacity: useTransform(smoothProgress, [0.7, 0.85], [0, 1]) }}
        />
      </motion.svg>

      {/* Data packets container - positioned to match SVG coordinate system */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          // Scale the coordinate system to match SVG viewBox (1920x4000)
          // The packets use offset-path with SVG coordinates, so we need to scale
          width: "100%",
          height: "100%",
        }}
      >
        {/* SVG-scaled container for data packets */}
        <motion.svg
          viewBox="0 0 1920 4000"
          preserveAspectRatio="xMidYMin slice"
          className="w-full h-full"
          style={{ opacity }}
        >
          {/* Render data packets as SVG circles with animated offset along paths */}
          {/* On low-power devices, show fewer packets (every other one) for performance */}
          {PACKET_CONFIGS
            .filter((_, index) => !isLowPowerDevice || index % 2 === 0)
            .map((config, index) => (
            <g key={index}>
              {/* Define the motion path for this packet - use lighter filter */}
              <circle
                r={isLowPowerDevice ? config.size * 0.8 : config.size}
                fill="#00d4ff"
                filter={isLowPowerDevice ? undefined : "url(#packetGlow)"}
                style={{
                  opacity: config.opacity,
                }}
              >
                {/* SMIL animation for motion along path */}
                <animateMotion
                  dur={`${config.duration}s`}
                  repeatCount="indefinite"
                  begin={`${config.delay}s`}
                  calcMode="linear"
                >
                  <mpath href={`#packet-path-${config.path}`} />
                </animateMotion>
              </circle>
            </g>
          ))}

          {/* Hidden paths for animateMotion reference */}
          <defs>
            <path id="packet-path-path1" d={CIRCUIT_PATHS.path1} />
            <path id="packet-path-path2" d={CIRCUIT_PATHS.path2} />
            <path id="packet-path-path3" d={CIRCUIT_PATHS.path3} />
            <path id="packet-path-path4" d={CIRCUIT_PATHS.path4} />
            <path id="packet-path-path5" d={CIRCUIT_PATHS.path5} />
            <path id="packet-path-path6" d={CIRCUIT_PATHS.path6} />
          </defs>
        </motion.svg>
      </div>
    </div>
  );
}
