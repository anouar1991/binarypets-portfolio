"use client";

import { useState, useEffect, useCallback, useRef } from "react";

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
  const [displayText, setDisplayText] = useState<string>("");
  const [isDecoding, setIsDecoding] = useState(false);
  const [hasDecoded, setHasDecoded] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random binary character
  const getRandomBinary = useCallback(() => {
    return Math.random() > 0.5 ? "1" : "0";
  }, []);

  // Generate scrambled text with some characters revealed
  const generateScrambledText = useCallback(
    (revealedCount: number) => {
      return text
        .split("")
        .map((char, index) => {
          // Preserve spaces
          if (char === " ") return " ";
          // Reveal characters up to revealedCount
          if (index < revealedCount) return char;
          // Scramble remaining characters with binary
          return getRandomBinary();
        })
        .join("");
    },
    [text, getRandomBinary]
  );

  // Main decode animation
  const startDecode = useCallback(() => {
    if (isDecoding || hasDecoded) return;

    setIsDecoding(true);

    // Initial state: all binary
    setDisplayText(generateScrambledText(0));

    let currentIndex = 0;
    const totalChars = text.length;

    // Animation loop for each character
    const decodeNextChar = () => {
      if (currentIndex >= totalChars) {
        // Animation complete
        setDisplayText(text);
        setIsDecoding(false);
        setHasDecoded(true);
        onComplete?.();
        return;
      }

      // Scramble effect for current character position
      let scrambleCount = 0;
      const maxScrambles = Math.floor(characterDuration / 16); // ~60fps

      const scrambleInterval = setInterval(() => {
        scrambleCount++;

        if (scrambleCount >= maxScrambles) {
          // Reveal this character
          clearInterval(scrambleInterval);
          currentIndex++;
          setDisplayText(generateScrambledText(currentIndex));

          // Schedule next character
          animationRef.current = setTimeout(decodeNextChar, staggerDelay);
        } else {
          // Keep scrambling
          setDisplayText(generateScrambledText(currentIndex));
        }
      }, 16); // ~60fps
    };

    // Start after initial delay
    animationRef.current = setTimeout(decodeNextChar, delay);
  }, [
    text,
    delay,
    characterDuration,
    staggerDelay,
    isDecoding,
    hasDecoded,
    generateScrambledText,
    onComplete,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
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

  // Show final text if not triggered yet (for SSR/initial render)
  const showText = displayText || (hasDecoded ? text : text.split("").map((c) => (c === " " ? " " : "0")).join(""));

  return (
    <span
      ref={containerRef}
      className={`font-mono ${className}`}
      aria-label={text}
    >
      {showText.split("").map((char, index) => (
        <span
          key={index}
          className={
            char !== text[index] && char !== " "
              ? "text-electric-cyan opacity-70"
              : ""
          }
        >
          {char}
        </span>
      ))}
    </span>
  );
}
