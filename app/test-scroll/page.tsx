"use client";

import AnimateOnScroll, { StaggerContainer, StaggerItem } from "@/components/AnimateOnScroll";

/**
 * Test page to demonstrate T-310: Scroll-triggered animations
 * Visit /test-scroll to see various animation variants in action.
 */
export default function TestScrollPage() {
  return (
    <div className="min-h-[400vh] bg-space-blue px-4 py-20">
      {/* Introduction */}
      <section className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-mono font-bold text-electric-cyan mb-6">
          Scroll-Triggered Animations
        </h1>
        <p className="text-gray-300 text-lg mb-8 text-center max-w-md">
          Scroll down to see elements animate as they enter the viewport.
          Each animation only triggers once.
        </p>
        <div className="animate-bounce text-electric-cyan text-4xl">
          ↓
        </div>
      </section>

      {/* Test 1: Basic fade-up animation (default) */}
      <section className="min-h-screen flex flex-col items-center justify-center">
        <AnimateOnScroll>
          <div className="bg-space-blue-300 border border-electric-cyan/30 rounded-lg p-8 max-w-md text-center">
            <h2 className="text-2xl font-mono text-electric-cyan mb-4">
              Fade Up (Default)
            </h2>
            <p className="text-gray-300">
              This element fades in while sliding up from below.
              The default animation variant.
            </p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Test 2: Different variants */}
      <section className="min-h-screen flex flex-col items-center justify-center gap-12">
        <h2 className="text-3xl font-mono text-white mb-8">Animation Variants</h2>

        <AnimateOnScroll variant="fadeLeft" delay={0}>
          <div className="bg-space-blue-300 border border-electric-cyan/30 rounded-lg p-6 w-64 text-center">
            <p className="text-electric-cyan font-mono">fadeLeft</p>
            <p className="text-gray-400 text-sm">Slides in from the right</p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fadeRight" delay={0.1}>
          <div className="bg-space-blue-300 border border-coral/30 rounded-lg p-6 w-64 text-center">
            <p className="text-coral font-mono">fadeRight</p>
            <p className="text-gray-400 text-sm">Slides in from the left</p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll variant="scaleUp" delay={0.2}>
          <div className="bg-space-blue-300 border border-electric-cyan/30 rounded-lg p-6 w-64 text-center">
            <p className="text-electric-cyan font-mono">scaleUp</p>
            <p className="text-gray-400 text-sm">Scales up while fading in</p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fadeIn" delay={0.3}>
          <div className="bg-space-blue-300 border border-coral/30 rounded-lg p-6 w-64 text-center">
            <p className="text-coral font-mono">fadeIn</p>
            <p className="text-gray-400 text-sm">Simple opacity fade</p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Test 3: Stagger container with multiple items */}
      <section className="min-h-screen flex flex-col items-center justify-center">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="text-3xl font-mono text-white mb-4">Staggered Grid</h2>
          <p className="text-gray-400">Cards animate in sequence with stagger delays</p>
        </AnimateOnScroll>

        <StaggerContainer
          staggerDelay={0.15}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <StaggerItem key={n}>
              <div className="bg-gradient-to-br from-space-blue-300 to-space-blue-200 border border-electric-cyan/20 rounded-lg p-6 text-center aspect-square flex items-center justify-center">
                <span className="text-4xl font-mono text-electric-cyan">{n}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Test 4: Custom duration and delay */}
      <section className="min-h-screen flex flex-col items-center justify-center gap-8">
        <AnimateOnScroll variant="fadeUp" duration={1.2} delay={0}>
          <div className="bg-space-blue-300 border border-electric-cyan/30 rounded-lg p-8 max-w-md text-center">
            <h2 className="text-2xl font-mono text-electric-cyan mb-4">
              Slow Animation
            </h2>
            <p className="text-gray-300">
              Duration: 1.2 seconds - a slower, more deliberate entrance.
            </p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* End marker */}
      <section className="min-h-[50vh] flex flex-col items-center justify-center">
        <AnimateOnScroll variant="scaleUp">
          <div className="text-center">
            <p className="text-4xl mb-4">✓</p>
            <p className="text-electric-cyan font-mono text-xl">
              All animations triggered once
            </p>
            <p className="text-gray-400 mt-2">
              Scroll back up - they won&apos;t re-animate
            </p>
          </div>
        </AnimateOnScroll>
      </section>
    </div>
  );
}
