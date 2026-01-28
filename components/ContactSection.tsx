"use client";

import DecodeText from "./DecodeText";
import AnimateOnScroll from "./AnimateOnScroll";
import ContactForm from "./ContactForm";

/**
 * Complete Contact Section with "Hire a Trainer" branding.
 * Features:
 * - DecodeText header effect with scroll trigger
 * - Coral accent color theme
 * - Functional contact form
 * - Direct email contact alternative
 * - Scroll-triggered animations
 */
export default function ContactSection() {
  return (
    <div className="max-w-3xl mx-auto">
      {/* Section Header with DecodeText */}
      <AnimateOnScroll variant="fadeUp" className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-coral mb-4">
          <DecodeText
            text="Hire a Trainer"
            triggerOnView
            className="inline-block"
            characterDuration={40}
            staggerDelay={25}
          />
        </h2>
        <p className="text-lg text-gray-300 font-sans max-w-lg mx-auto">
          Ready to deploy your own AI agents? Let&apos;s talk about how we can help
          transform your business with intelligent automation.
        </p>
      </AnimateOnScroll>

      {/* Two-column layout: Form + Contact Info */}
      <div className="grid md:grid-cols-5 gap-8">
        {/* Contact Form - Takes more space */}
        <AnimateOnScroll
          variant="fadeUp"
          delay={0.1}
          className="md:col-span-3"
        >
          <div className="bg-space-blue-100/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
            <ContactForm />
          </div>
        </AnimateOnScroll>

        {/* Contact Info Sidebar */}
        <AnimateOnScroll
          variant="fadeUp"
          delay={0.2}
          className="md:col-span-2"
        >
          <div className="bg-space-blue-100/30 backdrop-blur-sm border border-coral/20 rounded-2xl p-6 md:p-8 h-full">
            <h3 className="font-mono font-semibold text-white mb-6 text-lg">
              <DecodeText
                text="Direct Contact"
                triggerOnView
                characterDuration={30}
                staggerDelay={20}
              />
            </h3>

            {/* Email Contact */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-coral/20 border border-coral/40 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-coral"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/50 font-mono uppercase tracking-wider">
                    Email
                  </p>
                  <a
                    href="mailto:hello@binarypets.ai"
                    className="text-electric-cyan hover:text-electric-cyan/80 font-sans text-sm transition-colors"
                  >
                    hello@binarypets.ai
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-coral/20 border border-coral/40 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-coral"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/50 font-mono uppercase tracking-wider">
                    Response Time
                  </p>
                  <p className="text-white/80 font-sans text-sm">
                    Within 24 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Accent divider */}
            <div className="border-t border-coral/30 pt-6 mt-6">
              <p className="text-sm text-white/60 font-sans leading-relaxed">
                Prefer a quick chat? Our AI companions are always ready to answer
                basic questions in the{" "}
                <a
                  href="#demo"
                  className="text-electric-cyan hover:underline"
                >
                  demo section
                </a>
                {" "}above.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
