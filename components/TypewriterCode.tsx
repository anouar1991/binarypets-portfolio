"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";

interface TypewriterCodeProps {
  /** The code to display with typewriter effect */
  code: string;
  /** Programming language for syntax highlighting */
  language: string;
  /** Optional filename to display above code */
  filename?: string;
  /** Characters typed per second (default: 50) */
  speed?: number;
  /** Delay before typing starts when in view (ms) */
  startDelay?: number;
  /** Whether to trigger only once (default: true) */
  once?: boolean;
  /** Viewport threshold to trigger animation (0-1) */
  threshold?: number;
  /** Callback when typing completes */
  onComplete?: () => void;
}

/**
 * A code block component that types itself out character by character
 * when scrolled into view, with syntax highlighting applied progressively.
 */
export default function TypewriterCode({
  code,
  language,
  filename,
  speed = 50,
  startDelay = 300,
  once = true,
  threshold = 0.3,
  onComplete,
}: TypewriterCodeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once, amount: threshold });
  const [visibleChars, setVisibleChars] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const trimmedCode = code.trim();
  const totalChars = trimmedCode.length;

  // Get the visible portion of the code
  const visibleCode = trimmedCode.slice(0, visibleChars);

  // Calculate typing interval in ms
  const charInterval = 1000 / speed;

  // Start typing when in view
  useEffect(() => {
    if (isInView && !hasStarted) {
      const timeoutId = setTimeout(() => {
        setHasStarted(true);
      }, startDelay);

      return () => clearTimeout(timeoutId);
    }
  }, [isInView, hasStarted, startDelay]);

  // Animation loop using setInterval for simplicity
  useEffect(() => {
    if (!hasStarted || isComplete) return;

    let currentChar = 0;
    const intervalId = setInterval(() => {
      currentChar += 1;
      if (currentChar >= totalChars) {
        setVisibleChars(totalChars);
        setIsComplete(true);
        clearInterval(intervalId);
        onComplete?.();
      } else {
        setVisibleChars(currentChar);
      }
    }, charInterval);

    return () => clearInterval(intervalId);
  }, [hasStarted, isComplete, totalChars, charInterval, onComplete]);

  const isTyping = hasStarted && !isComplete;

  return (
    <div ref={containerRef} className="rounded-lg overflow-hidden border border-electric-cyan/20">
      {filename && (
        <div className="px-3 md:px-4 py-2 bg-space-blue-200 border-b border-electric-cyan/20 font-mono text-xs md:text-sm text-electric-cyan/70 flex items-center justify-between">
          <span className="truncate">{filename}</span>
          {isTyping && (
            <span className="text-xs text-electric-cyan/50 flex-shrink-0 ml-2">typing...</span>
          )}
        </div>
      )}
      <Highlight theme={themes.nightOwl} code={visibleCode || " "} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} p-3 md:p-4 overflow-x-auto text-xs md:text-sm min-h-[80px] md:min-h-[100px] relative`}
            style={{ ...style, backgroundColor: "#0d1e36", margin: 0 }}
          >
            {tokens.map((line, lineIndex) => {
              const lineProps = getLineProps({ line });
              return (
                <div key={lineIndex} {...lineProps}>
                  <span className="select-none text-gray-500 pr-4 w-8 inline-block text-right">
                    {lineIndex + 1}
                  </span>
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                  {/* Show cursor at the end of the last line while typing */}
                  {isTyping && lineIndex === tokens.length - 1 && (
                    <Cursor />
                  )}
                </div>
              );
            })}
            {/* If we haven't started yet, show cursor at start */}
            {!hasStarted && visibleChars === 0 && (
              <span className="absolute top-4 left-12">
                <Cursor />
              </span>
            )}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

/**
 * Blinking cursor component for the typewriter effect
 * Uses CSS animation for proper step-based blinking
 */
function Cursor() {
  return (
    <span
      className="inline-block w-2 h-[1.2em] bg-electric-cyan ml-[1px] align-middle animate-cursor-blink"
      style={{ verticalAlign: "text-bottom" }}
    />
  );
}

/**
 * TypewriterCodeBlock - Alternative version that can be used
 * within the CaseStudy component to replace static code blocks
 */
export function TypewriterCodeBlock({
  code,
  language,
  filename,
  speed = 50,
  startDelay = 300,
}: TypewriterCodeProps) {
  return (
    <TypewriterCode
      code={code}
      language={language}
      filename={filename}
      speed={speed}
      startDelay={startDelay}
    />
  );
}
