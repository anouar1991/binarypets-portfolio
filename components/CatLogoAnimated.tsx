"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useSpring } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

interface CatLogoAnimatedProps {
  className?: string;
  size?: number;
}

// Eye configuration constants
const EYE_CONFIG = {
  left: { cx: 70, cy: 100, socketRx: 18, socketRy: 20 },
  right: { cx: 130, cy: 100, socketRx: 18, socketRy: 20 },
  pupilRadius: 10,
  maxPupilOffset: 6, // Max pixels the pupil can move from center
};

// Blink animation configuration
const BLINK_CONFIG = {
  closeSpeed: 0.08, // Quick close (80ms)
  holdClosed: 0.05, // Brief hold (50ms)
  openSpeed: 0.15, // Slower open (150ms)
  intervalMs: 4000, // Blink every 4s while idle (after initial blink)
};

/**
 * Animated BinaryPets Cat Mascot
 *
 * Features:
 * - Eyes follow cursor position using Framer Motion spring physics
 * - Pupils constrained within eye socket bounds
 * - Smooth 60fps tracking with natural spring easing
 * - Natural blink animation when mouse is idle for 3+ seconds
 */
export default function CatLogoAnimated({
  className = "",
  size = 200,
}: CatLogoAnimatedProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { x: mouseX, y: mouseY, isIdle } = useMousePosition({ idleTimeoutMs: 3000 });
  const [svgCenter, setSvgCenter] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const blinkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Spring configs for natural eye movement
  const springConfig = { stiffness: 150, damping: 15, mass: 0.5 };

  // Create spring values for each pupil
  const leftPupilX = useSpring(0, springConfig);
  const leftPupilY = useSpring(0, springConfig);
  const rightPupilX = useSpring(0, springConfig);
  const rightPupilY = useSpring(0, springConfig);

  // Update SVG center position on mount and resize
  useEffect(() => {
    const updateSvgCenter = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        setSvgCenter({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
    };

    updateSvgCenter();
    window.addEventListener("resize", updateSvgCenter);
    window.addEventListener("scroll", updateSvgCenter);

    return () => {
      window.removeEventListener("resize", updateSvgCenter);
      window.removeEventListener("scroll", updateSvgCenter);
    };
  }, []);

  // Blink animation function
  const performBlink = useCallback(() => {
    setIsBlinking(true);
    // Total blink duration
    const blinkDuration = (BLINK_CONFIG.closeSpeed + BLINK_CONFIG.holdClosed + BLINK_CONFIG.openSpeed) * 1000;
    setTimeout(() => {
      setIsBlinking(false);
    }, blinkDuration);
  }, []);

  // Handle idle state - trigger blinks when idle
  useEffect(() => {
    if (isIdle) {
      // Trigger first blink immediately when becoming idle
      performBlink();

      // Continue blinking at intervals while idle
      blinkIntervalRef.current = setInterval(() => {
        performBlink();
      }, BLINK_CONFIG.intervalMs);
    } else {
      // Stop blinking when mouse moves
      if (blinkIntervalRef.current) {
        clearInterval(blinkIntervalRef.current);
        blinkIntervalRef.current = null;
      }
      setIsBlinking(false);
    }

    return () => {
      if (blinkIntervalRef.current) {
        clearInterval(blinkIntervalRef.current);
      }
    };
  }, [isIdle, performBlink]);

  // Calculate pupil offset based on cursor position
  useEffect(() => {
    if (!svgRef.current) return;

    const scale = size / 200; // Scale factor for viewBox

    // Calculate direction vector from SVG center to mouse
    const dx = mouseX - svgCenter.x;
    const dy = mouseY - svgCenter.y;

    // Calculate distance for intensity (closer = less movement, far = max movement)
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 500; // Distance at which eyes reach max offset

    // Normalize and scale the offset
    const intensity = Math.min(distance / maxDistance, 1);

    // Calculate angle for direction
    const angle = Math.atan2(dy, dx);

    // Calculate offset for each pupil (constrained to max offset)
    const offsetX = Math.cos(angle) * EYE_CONFIG.maxPupilOffset * intensity;
    const offsetY = Math.sin(angle) * EYE_CONFIG.maxPupilOffset * intensity;

    // Apply offset to both pupils (same direction since eyes track together)
    leftPupilX.set(offsetX * scale);
    leftPupilY.set(offsetY * scale);
    rightPupilX.set(offsetX * scale);
    rightPupilY.set(offsetY * scale);
  }, [
    mouseX,
    mouseY,
    svgCenter,
    size,
    leftPupilX,
    leftPupilY,
    rightPupilX,
    rightPupilY,
  ]);

  const scale = size / 200;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="BinaryPets cat mascot with animated eyes"
      style={{ willChange: 'transform' }}
    >
      {/* Ears Group */}
      <g id="ears">
        <path
          id="left-ear"
          d="M35 85 L55 25 L85 70 Z"
          className="fill-electric-cyan"
        />
        <path
          id="left-ear-inner"
          d="M45 75 L55 40 L75 68 Z"
          className="fill-space-blue-300"
        />
        <path
          id="right-ear"
          d="M165 85 L145 25 L115 70 Z"
          className="fill-electric-cyan"
        />
        <path
          id="right-ear-inner"
          d="M155 75 L145 40 L125 68 Z"
          className="fill-space-blue-300"
        />
      </g>

      {/* Body/Head Group */}
      <g id="body">
        <ellipse
          cx="100"
          cy="115"
          rx="70"
          ry="65"
          className="fill-space-blue-300 stroke-electric-cyan stroke-2"
        />
        <path
          id="nose"
          d="M100 130 L94 142 L106 142 Z"
          className="fill-coral"
        />
        <path
          id="mouth-left"
          d="M100 142 Q85 155 75 145"
          className="stroke-electric-cyan/60 stroke-2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          id="mouth-right"
          d="M100 142 Q115 155 125 145"
          className="stroke-electric-cyan/60 stroke-2"
          fill="none"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="125"
          x2="70"
          y2="130"
          className="stroke-electric-cyan/40 stroke-1"
        />
        <line
          x1="30"
          y1="140"
          x2="70"
          y2="140"
          className="stroke-electric-cyan/40 stroke-1"
        />
        <line
          x1="30"
          y1="155"
          x2="70"
          y2="150"
          className="stroke-electric-cyan/40 stroke-1"
        />
        <line
          x1="170"
          y1="125"
          x2="130"
          y2="130"
          className="stroke-electric-cyan/40 stroke-1"
        />
        <line
          x1="170"
          y1="140"
          x2="130"
          y2="140"
          className="stroke-electric-cyan/40 stroke-1"
        />
        <line
          x1="170"
          y1="155"
          x2="130"
          y2="150"
          className="stroke-electric-cyan/40 stroke-1"
        />
      </g>

      {/* Left Eye Group - Animated */}
      <g id="left-eye">
        <ellipse
          id="left-eye-socket"
          cx={EYE_CONFIG.left.cx}
          cy={EYE_CONFIG.left.cy}
          rx={EYE_CONFIG.left.socketRx}
          ry={EYE_CONFIG.left.socketRy}
          className="fill-white"
        />
        {/* Animated Pupil - GPU accelerated with will-change */}
        <motion.circle
          id="left-eye-pupil"
          cx={EYE_CONFIG.left.cx}
          cy={EYE_CONFIG.left.cy}
          r={EYE_CONFIG.pupilRadius}
          className="fill-space-blue"
          style={{
            translateX: leftPupilX,
            translateY: leftPupilY,
            willChange: 'transform',
          }}
        />
        {/* Eye highlight follows pupil - shares transform with pupil */}
        <motion.circle
          id="left-eye-highlight"
          cx={EYE_CONFIG.left.cx + 4}
          cy={EYE_CONFIG.left.cy - 4}
          r={4}
          className="fill-white opacity-80"
          style={{
            translateX: leftPupilX,
            translateY: leftPupilY,
            // Shares GPU layer with parent SVG, no separate will-change needed
          }}
        />
        {/* Eyelid - animates closed during blink */}
        <motion.ellipse
          id="left-eyelid"
          cx={EYE_CONFIG.left.cx}
          cy={EYE_CONFIG.left.cy}
          rx={EYE_CONFIG.left.socketRx + 2}
          ry={EYE_CONFIG.left.socketRy + 2}
          className="fill-space-blue-300"
          initial={{ scaleY: 0 }}
          animate={{
            scaleY: isBlinking ? 1 : 0,
            originY: 0.5
          }}
          transition={{
            duration: isBlinking ? BLINK_CONFIG.closeSpeed : BLINK_CONFIG.openSpeed,
            ease: isBlinking ? "easeIn" : "easeOut"
          }}
        />
      </g>

      {/* Right Eye Group - Animated */}
      <g id="right-eye">
        <ellipse
          id="right-eye-socket"
          cx={EYE_CONFIG.right.cx}
          cy={EYE_CONFIG.right.cy}
          rx={EYE_CONFIG.right.socketRx}
          ry={EYE_CONFIG.right.socketRy}
          className="fill-white"
        />
        {/* Animated Pupil - GPU accelerated with will-change */}
        <motion.circle
          id="right-eye-pupil"
          cx={EYE_CONFIG.right.cx}
          cy={EYE_CONFIG.right.cy}
          r={EYE_CONFIG.pupilRadius}
          className="fill-space-blue"
          style={{
            translateX: rightPupilX,
            translateY: rightPupilY,
            willChange: 'transform',
          }}
        />
        {/* Eye highlight follows pupil - shares transform with pupil */}
        <motion.circle
          id="right-eye-highlight"
          cx={EYE_CONFIG.right.cx + 4}
          cy={EYE_CONFIG.right.cy - 4}
          r={4}
          className="fill-white opacity-80"
          style={{
            translateX: rightPupilX,
            translateY: rightPupilY,
            // Shares GPU layer with parent SVG, no separate will-change needed
          }}
        />
        {/* Eyelid - animates closed during blink */}
        <motion.ellipse
          id="right-eyelid"
          cx={EYE_CONFIG.right.cx}
          cy={EYE_CONFIG.right.cy}
          rx={EYE_CONFIG.right.socketRx + 2}
          ry={EYE_CONFIG.right.socketRy + 2}
          className="fill-space-blue-300"
          initial={{ scaleY: 0 }}
          animate={{
            scaleY: isBlinking ? 1 : 0,
            originY: 0.5
          }}
          transition={{
            duration: isBlinking ? BLINK_CONFIG.closeSpeed : BLINK_CONFIG.openSpeed,
            ease: isBlinking ? "easeIn" : "easeOut"
          }}
        />
      </g>

      {/* Digital circuit accent on forehead */}
      <g id="circuit-accent" className="opacity-60">
        <circle cx="100" cy="75" r="3" className="fill-electric-cyan" />
        <line
          x1="100"
          y1="78"
          x2="100"
          y2="85"
          className="stroke-electric-cyan stroke-1"
        />
        <line
          x1="85"
          y1="75"
          x2="97"
          y2="75"
          className="stroke-electric-cyan stroke-1"
        />
        <line
          x1="103"
          y1="75"
          x2="115"
          y2="75"
          className="stroke-electric-cyan stroke-1"
        />
        <circle cx="85" cy="75" r="2" className="fill-electric-cyan" />
        <circle cx="115" cy="75" r="2" className="fill-electric-cyan" />
      </g>
    </svg>
  );
}
