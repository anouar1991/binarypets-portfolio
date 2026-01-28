'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

interface UseMousePositionOptions {
  /** Throttle interval in ms - lower = more responsive, higher = better performance */
  throttleMs?: number;
  /** Idle timeout in ms - time without movement before isIdle becomes true */
  idleTimeoutMs?: number;
}

interface UseMousePositionReturn {
  /** Current mouse X coordinate */
  x: number;
  /** Current mouse Y coordinate */
  y: number;
  /** True when mouse hasn't moved for idleTimeoutMs */
  isIdle: boolean;
}

/**
 * Hook that tracks the mouse cursor position globally.
 * Uses requestAnimationFrame for smooth 60fps performance.
 * Also tracks idle state for triggering idle animations.
 *
 * @param options - Configuration options
 * @returns Current mouse position {x, y} and isIdle state
 */
export function useMousePosition(options: UseMousePositionOptions = {}): UseMousePositionReturn {
  const { throttleMs = 16, idleTimeoutMs = 3000 } = options; // ~60fps, 3s idle default

  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isIdle, setIsIdle] = useState(false);
  const frameRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const latestPositionRef = useRef<MousePosition>({ x: 0, y: 0 });
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetIdleTimer = useCallback(() => {
    // Clear existing idle timer
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }

    // User is active - not idle
    setIsIdle(false);

    // Set new idle timer
    idleTimerRef.current = setTimeout(() => {
      setIsIdle(true);
    }, idleTimeoutMs);
  }, [idleTimeoutMs]);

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

      // Reset idle timer on any movement
      resetIdleTimer();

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

    // Start initial idle timer
    resetIdleTimer();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, [throttleMs, updatePosition, resetIdleTimer]);

  return { x: position.x, y: position.y, isIdle };
}

export default useMousePosition;
