"use client";

import { useState } from "react";
import DecodeText from "@/components/DecodeText";

export default function TestDecodePage() {
  const [key, setKey] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  const resetAnimations = () => {
    setKey((k) => k + 1);
    setCompletedCount(0);
  };

  return (
    <div className="min-h-screen bg-space-blue p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <h1 className="text-3xl font-mono font-bold text-electric-cyan mb-8">
          DecodeText Component Test
        </h1>

        {/* Reset button */}
        <button
          onClick={resetAnimations}
          className="px-6 py-2 bg-electric-cyan text-space-blue font-mono font-semibold rounded-lg hover:bg-electric-cyan/90 transition-all"
        >
          Reset Animations
        </button>

        {/* Test 1: Basic decode */}
        <div className="space-y-4">
          <h2 className="text-xl font-sans text-gray-300">
            Test 1: Basic Binary Decode
          </h2>
          <div className="p-6 bg-space-blue-50 rounded-lg border border-electric-cyan/30">
            <DecodeText
              key={`basic-${key}`}
              text="Hello World"
              className="text-2xl text-white"
              onComplete={() => setCompletedCount((c) => c + 1)}
            />
          </div>
          <p className="text-sm text-gray-400">
            Should start as 0s and 1s, then decode to &quot;Hello World&quot;
          </p>
        </div>

        {/* Test 2: Longer text */}
        <div className="space-y-4">
          <h2 className="text-xl font-sans text-gray-300">
            Test 2: Longer Text with Delay
          </h2>
          <div className="p-6 bg-space-blue-50 rounded-lg border border-electric-cyan/30">
            <DecodeText
              key={`longer-${key}`}
              text="Deploy Your First Digital Companion"
              className="text-2xl text-white"
              delay={500}
              onComplete={() => setCompletedCount((c) => c + 1)}
            />
          </div>
          <p className="text-sm text-gray-400">
            500ms delay before starting, full headline decode
          </p>
        </div>

        {/* Test 3: Fast decode */}
        <div className="space-y-4">
          <h2 className="text-xl font-sans text-gray-300">
            Test 3: Fast Decode (Short Duration)
          </h2>
          <div className="p-6 bg-space-blue-50 rounded-lg border border-electric-cyan/30">
            <DecodeText
              key={`fast-${key}`}
              text="BinaryPets"
              className="text-3xl text-electric-cyan font-bold"
              characterDuration={30}
              staggerDelay={20}
              onComplete={() => setCompletedCount((c) => c + 1)}
            />
          </div>
          <p className="text-sm text-gray-400">
            Faster character decode with shorter stagger
          </p>
        </div>

        {/* Test 4: Multiple lines */}
        <div className="space-y-4">
          <h2 className="text-xl font-sans text-gray-300">
            Test 4: Multiple DecodeText Components
          </h2>
          <div className="p-6 bg-space-blue-50 rounded-lg border border-electric-cyan/30 space-y-4">
            <div>
              <DecodeText
                key={`multi1-${key}`}
                text="RETRIEVERS"
                className="text-xl text-coral font-bold"
                delay={0}
              />
            </div>
            <div>
              <DecodeText
                key={`multi2-${key}`}
                text="WATCHDOGS"
                className="text-xl text-electric-cyan font-bold"
                delay={400}
              />
            </div>
            <div>
              <DecodeText
                key={`multi3-${key}`}
                text="COURIERS"
                className="text-xl text-coral font-bold"
                delay={800}
              />
            </div>
            <div>
              <DecodeText
                key={`multi4-${key}`}
                text="ARCHITECTS"
                className="text-xl text-electric-cyan font-bold"
                delay={1200}
              />
            </div>
          </div>
          <p className="text-sm text-gray-400">
            Multiple decode texts with staggered start times
          </p>
        </div>

        {/* Test 5: Scroll triggered (scroll down to see) */}
        <div className="space-y-4">
          <h2 className="text-xl font-sans text-gray-300">
            Test 5: Scroll-Triggered Decode
          </h2>
          <p className="text-sm text-gray-400 mb-8">
            Scroll down to trigger the animation
          </p>
        </div>

        {/* Spacer to allow scrolling */}
        <div className="h-[50vh]" />

        <div className="space-y-4">
          <div className="p-6 bg-space-blue-50 rounded-lg border border-coral/30">
            <DecodeText
              key={`scroll-${key}`}
              text="This text decodes when scrolled into view"
              className="text-2xl text-coral"
              triggerOnView={true}
              trigger={false}
              onComplete={() => setCompletedCount((c) => c + 1)}
            />
          </div>
        </div>

        {/* Animation completion status */}
        <div className="fixed bottom-4 right-4 p-4 bg-space-blue-50 rounded-lg border border-electric-cyan/30">
          <p className="text-sm text-gray-300">
            Animations completed:{" "}
            <span className="text-electric-cyan font-mono">{completedCount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
