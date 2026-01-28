'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

interface UseMousePositionOptions {
  /** Throttle interval in ms - lower = more responsive, higher = better performance */
  throttleMs?: number;
}

/**
 * Hook that tracks the mouse cursor position globally.
 * Uses requestAnimationFrame for smooth 60fps performance.
 *
 * @param options - Configuration options
 * @returns Current mouse position {x, y}
 */
export function useMousePosition(options: UseMousePositionOptions = {}): MousePosition {
  const { throttleMs = 16 } = options; // ~60fps by default

  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const latestPositionRef = useRef<MousePosition>({ x: 0, y: 0 });

  const updatePosition = useCallback(() => {
    setPosition(latestPositionRef.current);
    frameRef.current = null;
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      latestPositionRef.current = {
        x: event.clientX,
        y: event.clientY,
      };

      const now = performance.now();

      // Throttle updates based on throttleMs
      if (now - lastUpdateRef.current >= throttleMs) {
        lastUpdateRef.current = now;

        // Use requestAnimationFrame for smooth visual updates
        if (frameRef.current === null) {
          frameRef.current = requestAnimationFrame(updatePosition);
        }
      }
    };

    // Add event listener with passive option for better scroll performance
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [throttleMs, updatePosition]);

  return position;
}

export default useMousePosition;
