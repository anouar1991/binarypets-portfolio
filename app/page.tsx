import CatLogoAnimated from "@/components/CatLogoAnimated";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Cat Mascot with eye tracking animation */}
          <div className="mb-8 flex justify-center">
            <CatLogoAnimated size={200} className="drop-shadow-[0_0_40px_rgba(0,212,255,0.4)]" />
          </div>

          {/* Brand Name */}
          <h1 className="text-4xl md:text-5xl font-mono font-bold text-electric-cyan mb-4 tracking-tight">
            BinaryPets
          </h1>

          {/* Main Headline - T-240 requirement */}
          <h2 className="text-2xl md:text-4xl font-mono font-semibold text-white mb-6">
            Deploy Your First Digital Companion
          </h2>

          {/* Sub-headline describing services */}
          <p className="text-lg md:text-xl font-sans text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Premium AI agents crafted for your business needs. We build intelligent,
            autonomous companions that transform how your business operates.
          </p>

          {/* CTA Buttons - T-240 requirement: Two CTAs with Electric Cyan and Coral */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#services"
              className="px-8 py-4 bg-electric-cyan text-space-blue font-mono font-semibold rounded-lg hover:bg-electric-cyan/90 transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] min-w-[200px]"
            >
              Meet the Pack
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-coral text-white font-mono font-semibold rounded-lg hover:bg-coral/90 transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,127,102,0.5)] min-w-[200px]"
            >
              Hire a Trainer
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen flex items-center justify-center px-4 bg-space-blue-50">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-6">
            Meet the Pack
          </h2>
          <p className="text-gray-300 font-sans">
            Our agents come in four species, each specialized for different tasks.
          </p>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-6">
            Technical Showcase
          </h2>
          <p className="text-gray-300 font-sans">
            See how we&apos;ve deployed AI agents in real-world scenarios.
          </p>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="min-h-screen flex items-center justify-center px-4 bg-space-blue-50">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-6">
            Play with a Pet
          </h2>
          <p className="text-gray-300 font-sans">
            Try our interactive demo and see what our agents can do.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-coral mb-6">
            Hire a Trainer
          </h2>
          <p className="text-gray-300 font-sans">
            Ready to deploy your own AI agents? Let&apos;s talk.
          </p>
        </div>
      </section>
    </>
  );
}
