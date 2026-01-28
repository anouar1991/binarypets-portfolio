"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";

interface DecodeTextProps {
  text: string;
  className?: string;
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Duration for each character to decode (ms) */
  characterDuration?: number;
  /** Stagger delay between characters (ms) */
  staggerDelay?: number;
  /** Trigger animation on mount or when triggered prop changes */
  trigger?: boolean;
  /** Callback when decode animation completes */
  onComplete?: () => void;
  /** Use IntersectionObserver to trigger on scroll into view */
  triggerOnView?: boolean;
}

/**
 * DecodeText - Animated text that decodes from binary to readable text.
 *
 * Performance optimizations:
 * - Uses useMemo to cache rendered spans and avoid re-creating on every frame
 * - Reduced scramble frequency (30fps instead of 60fps) - still looks smooth
 * - Uses requestAnimationFrame for smoother timing
 */
export default function DecodeText({
  text,
  className = "",
  delay = 0,
  characterDuration = 50,
  staggerDelay = 30,
  trigger = true,
  onComplete,
  triggerOnView = false,
}: DecodeTextProps) {
  // Track if component has mounted (for SSR hydration compatibility)
  const [hasMounted, setHasMounted] = useState(false);
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [scrambleKey, setScrambleKey] = useState<number>(0);
  const [isDecoding, setIsDecoding] = useState(false);
  const [hasDecoded, setHasDecoded] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mark as mounted after first render (SSR hydration fix)
  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Memoize text array to avoid recreating on each render
  const textChars = useMemo(() => text.split(""), [text]);

  // Generate stable random binary string (regenerated only when scrambleKey changes)
  // Only generate random values after mount to avoid SSR hydration mismatch
  const randomBinary = useMemo(() => {
    if (!hasMounted) {
      // Return predictable "0"s for SSR - will update immediately on mount
      return textChars.map(char => char === " " ? " " : "0");
    }
    return textChars.map(char =>
      char === " " ? " " : (Math.random() > 0.5 ? "1" : "0")
    );
  }, [textChars, scrambleKey, hasMounted]);

  // Main decode animation using requestAnimationFrame
  const startDecode = useCallback(() => {
    if (isDecoding || hasDecoded) return;

    setIsDecoding(true);
    setRevealedCount(0);

    let currentIndex = 0;
    const totalChars = text.length;

    // Use reduced frequency for scramble (30fps is visually sufficient)
    const scrambleInterval = 33; // ~30fps
    const maxScrambles = Math.ceil(characterDuration / scrambleInterval);

    const decodeNextChar = () => {
      if (currentIndex >= totalChars) {
        setRevealedCount(totalChars);
        setIsDecoding(false);
        setHasDecoded(true);
        onComplete?.();
        return;
      }

      let scrambleCount = 0;

      intervalRef.current = setInterval(() => {
        scrambleCount++;
        // Trigger re-render with new random binary
        setScrambleKey(k => k + 1);

        if (scrambleCount >= maxScrambles) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          currentIndex++;
          setRevealedCount(currentIndex);

          // Use requestAnimationFrame for smoother scheduling
          animationRef.current = requestAnimationFrame(() => {
            setTimeout(decodeNextChar, staggerDelay);
          });
        }
      }, scrambleInterval);
    };

    // Start after initial delay
    setTimeout(decodeNextChar, delay);
  }, [
    text,
    delay,
    characterDuration,
    staggerDelay,
    isDecoding,
    hasDecoded,
    onComplete,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Trigger on mount if not using viewport trigger
  useEffect(() => {
    if (trigger && !triggerOnView && !hasDecoded) {
      startDecode();
    }
  }, [trigger, triggerOnView, hasDecoded, startDecode]);

  // IntersectionObserver for scroll-triggered animation
  useEffect(() => {
    if (!triggerOnView || hasDecoded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasDecoded) {
            startDecode();
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before fully in view
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [triggerOnView, hasDecoded, startDecode]);

  // Memoize the rendered spans to avoid recreating on every render
  // Only update when revealedCount or randomBinary changes
  const renderedChars = useMemo(() => {
    return textChars.map((char, index) => {
      const isRevealed = index < revealedCount || hasDecoded;
      const displayChar = isRevealed ? char : (char === " " ? " " : randomBinary[index]);
      const isBinary = !isRevealed && char !== " ";

      return (
        <span
          key={index}
          className={isBinary ? "text-electric-cyan opacity-70" : ""}
        >
          {displayChar}
        </span>
      );
    });
  }, [textChars, revealedCount, randomBinary, hasDecoded]);

  return (
    <span
      ref={containerRef}
      className={`font-mono ${className}`}
      aria-label={text}
    >
      {renderedChars}
    </span>
  );
}
