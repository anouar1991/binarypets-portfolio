'use client';

import { useMousePosition } from '@/hooks/useMousePosition';

/**
 * Debug component to visualize mouse position and idle state tracking.
 * Used for validation of T-210 and T-230 tasks.
 * Only renders in development mode.
 */
export function MouseDebug() {
  const { x, y, isIdle } = useMousePosition({ idleTimeoutMs: 3000 });

  // Only show debug overlay in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-space-blue/90 backdrop-blur-sm border border-electric-cyan/30 rounded-lg p-4 font-mono text-sm z-50 hidden md:block">
      <div className="text-electric-cyan mb-2">Mouse Position</div>
      <div className="grid grid-cols-2 gap-2 text-gray-300">
        <span className="text-coral">X:</span>
        <span>{x.toFixed(0)}</span>
        <span className="text-coral">Y:</span>
        <span>{y.toFixed(0)}</span>
        <span className="text-coral">Idle:</span>
        <span className={isIdle ? 'text-coral font-bold' : 'text-green-400'}>
          {isIdle ? 'YES → BLINK' : 'NO'}
        </span>
      </div>
      <div
        className="mt-3 w-3 h-3 bg-electric-cyan rounded-full transition-transform duration-75"
        style={{
          transform: `translate(${(x % 100) - 50}px, ${(y % 100) - 50}px)`,
        }}
      />
    </div>
  );
}

export default MouseDebug;
