export default function Home() {
  return (
    <main className="min-h-screen bg-space-blue p-8">
      {/* Design Tokens Demo */}
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header with monospace font */}
        <header className="text-center">
          <h1 className="text-5xl font-mono font-bold text-electric-cyan mb-4">
            BinaryPets
          </h1>
          <p className="text-xl font-sans text-gray-300">
            AI Agent Boutique
          </p>
        </header>

        {/* Color Palette Demo */}
        <section className="space-y-6">
          <h2 className="text-2xl font-mono text-electric-cyan">Color Palette</h2>

          {/* Deep Space Blue */}
          <div className="space-y-2">
            <h3 className="font-mono text-sm text-gray-400">Deep Space Blue</h3>
            <div className="flex gap-2">
              <div className="w-16 h-16 bg-space-blue-50 rounded flex items-center justify-center text-xs">50</div>
              <div className="w-16 h-16 bg-space-blue rounded flex items-center justify-center text-xs">DEFAULT</div>
              <div className="w-16 h-16 bg-space-blue-200 rounded flex items-center justify-center text-xs">200</div>
            </div>
          </div>

          {/* Electric Cyan */}
          <div className="space-y-2">
            <h3 className="font-mono text-sm text-gray-400">Electric Cyan</h3>
            <div className="flex gap-2">
              <div className="w-16 h-16 bg-electric-cyan-100 rounded flex items-center justify-center text-xs text-space-blue">100</div>
              <div className="w-16 h-16 bg-electric-cyan rounded flex items-center justify-center text-xs text-space-blue">DEFAULT</div>
              <div className="w-16 h-16 bg-electric-cyan-700 rounded flex items-center justify-center text-xs">700</div>
            </div>
          </div>

          {/* Soft Coral */}
          <div className="space-y-2">
            <h3 className="font-mono text-sm text-gray-400">Soft Coral</h3>
            <div className="flex gap-2">
              <div className="w-16 h-16 bg-coral-100 rounded flex items-center justify-center text-xs text-space-blue">100</div>
              <div className="w-16 h-16 bg-coral rounded flex items-center justify-center text-xs text-space-blue">DEFAULT</div>
              <div className="w-16 h-16 bg-coral-700 rounded flex items-center justify-center text-xs">700</div>
            </div>
          </div>
        </section>

        {/* Typography Demo */}
        <section className="space-y-6">
          <h2 className="text-2xl font-mono text-electric-cyan">Typography</h2>

          <div className="space-y-4">
            <div className="p-4 border border-electric-cyan/20 rounded-lg">
              <p className="text-sm text-gray-400 mb-2 font-mono">font-mono (JetBrains Mono)</p>
              <p className="font-mono text-2xl text-white">Deploy Your First Digital Companion</p>
              <p className="font-mono text-lg text-electric-cyan mt-2">01001000 01100101 01101100 01101100 01101111</p>
            </div>

            <div className="p-4 border border-coral/20 rounded-lg">
              <p className="text-sm text-gray-400 mb-2 font-mono">font-sans (Inter)</p>
              <p className="font-sans text-2xl text-white">Premium AI agents crafted for your business needs.</p>
              <p className="font-sans text-base text-gray-300 mt-2">
                We build intelligent, autonomous agents that transform how your business operates.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Buttons Demo */}
        <section className="space-y-6">
          <h2 className="text-2xl font-mono text-electric-cyan">Call-to-Action Buttons</h2>
          <div className="flex gap-4 flex-wrap">
            <button className="px-6 py-3 bg-electric-cyan text-space-blue font-mono font-semibold rounded-lg hover:bg-electric-cyan-400 transition-colors">
              Meet the Pack
            </button>
            <button className="px-6 py-3 bg-coral text-white font-mono font-semibold rounded-lg hover:bg-coral-500 transition-colors">
              Hire a Trainer
            </button>
            <button className="px-6 py-3 border-2 border-electric-cyan text-electric-cyan font-mono font-semibold rounded-lg hover:bg-electric-cyan/10 transition-colors">
              Learn More
            </button>
          </div>
        </section>

        {/* Text Colors Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono text-electric-cyan">Text Colors</h2>
          <p className="text-electric-cyan font-mono">text-electric-cyan: Primary accent for headers and highlights</p>
          <p className="text-coral font-mono">text-coral: Secondary accent for CTAs and emphasis</p>
          <p className="text-white font-sans">text-white: Primary body text</p>
          <p className="text-gray-300 font-sans">text-gray-300: Secondary body text</p>
          <p className="text-gray-500 font-sans">text-gray-500: Muted text</p>
        </section>
      </div>
    </main>
  );
}
