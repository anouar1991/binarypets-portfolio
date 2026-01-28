"use client";

import GlassCard from "@/components/GlassCard";

export default function TestGlassPage() {
  return (
    <div className="min-h-screen bg-space-blue p-8">
      <h1 className="mb-8 font-mono text-3xl text-electric-cyan">
        GlassCard Component Test
      </h1>

      <p className="mb-8 text-white/70">
        Hover over the cards to see 3D tilt and gloss reflection effects.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Default card */}
        <GlassCard className="p-6">
          <h3 className="mb-2 font-mono text-xl text-electric-cyan">
            Default Card
          </h3>
          <p className="text-white/80">
            This card uses default settings: 15° max tilt, glass blur,
            and gloss effect that follows your cursor.
          </p>
        </GlassCard>

        {/* Subtle tilt card */}
        <GlassCard className="p-6" maxTilt={8} tiltStiffness={200}>
          <h3 className="mb-2 font-mono text-xl text-coral">
            Subtle Tilt
          </h3>
          <p className="text-white/80">
            This card has reduced tilt (8°) and slower spring animation
            for a more subtle effect.
          </p>
        </GlassCard>

        {/* No gloss card */}
        <GlassCard className="p-6" showGloss={false}>
          <h3 className="mb-2 font-mono text-xl text-electric-cyan">
            No Gloss
          </h3>
          <p className="text-white/80">
            The gloss reflection is disabled on this card.
            Only the 3D tilt effect is active.
          </p>
        </GlassCard>

        {/* Agent card example */}
        <GlassCard className="p-6">
          <div className="mb-4 text-4xl">🔍</div>
          <h3 className="mb-2 font-mono text-xl text-electric-cyan">
            Retrievers
          </h3>
          <p className="text-white/80">
            Data-fetching agents that search, retrieve, and synthesize
            information from multiple sources.
          </p>
        </GlassCard>

        {/* Agent card example 2 */}
        <GlassCard className="p-6">
          <div className="mb-4 text-4xl">🛡️</div>
          <h3 className="mb-2 font-mono text-xl text-coral">
            Watchdogs
          </h3>
          <p className="text-white/80">
            Monitoring agents that track systems, detect anomalies,
            and alert on important events.
          </p>
        </GlassCard>

        {/* Agent card example 3 */}
        <GlassCard className="p-6" maxTilt={20} tiltDamping={15}>
          <div className="mb-4 text-4xl">📦</div>
          <h3 className="mb-2 font-mono text-xl text-electric-cyan">
            Couriers
          </h3>
          <p className="text-white/80">
            Message delivery agents that route, transform, and deliver
            data between systems.
          </p>
        </GlassCard>
      </div>

      <div className="mt-12 text-white/50 font-mono text-sm">
        <p>✓ Glass-morphism background with blur</p>
        <p>✓ 3D tilt toward cursor position</p>
        <p>✓ Gloss reflection moves with cursor</p>
        <p>✓ Spring physics for smooth animation</p>
      </div>
    </div>
  );
}
