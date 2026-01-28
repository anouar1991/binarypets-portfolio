import CatLogoAnimated from "@/components/CatLogoAnimated";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Cat Mascot with eye tracking animation */}
          <div className="mb-8 flex justify-center">
            <CatLogoAnimated size={180} className="drop-shadow-[0_0_30px_rgba(0,212,255,0.3)]" />
          </div>

          <h1 className="text-4xl md:text-6xl font-mono font-bold text-electric-cyan mb-6">
            BinaryPets
          </h1>
          <p className="text-xl md:text-2xl font-sans text-gray-300 mb-8">
            Deploy Your First Digital Companion
          </p>
          <p className="text-gray-400 font-sans max-w-2xl mx-auto">
            Premium AI agents crafted for your business needs. We build intelligent,
            autonomous agents that transform how your business operates.
          </p>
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
