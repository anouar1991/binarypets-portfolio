"use client";

import { useState } from "react";
import ContactForm, { ContactFormData } from "@/components/ContactForm";
import AnimateOnScroll from "@/components/AnimateOnScroll";

/**
 * Test page for T-440: Contact section validation
 *
 * Validates:
 * 1. Form fields render correctly
 * 2. Invalid email shows error
 * 3. Submit button disabled when invalid
 */
export default function TestContactPage() {
  const [lastSubmission, setLastSubmission] = useState<ContactFormData | null>(null);
  const [submissionCount, setSubmissionCount] = useState(0);

  async function handleSubmit(data: ContactFormData) {
    setLastSubmission(data);
    setSubmissionCount((prev) => prev + 1);
  }

  return (
    <main className="min-h-screen bg-space-blue p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-mono text-electric-cyan">
          T-440: Contact Form Test
        </h1>

        {/* Test Instructions */}
        <div className="bg-space-blue-50/50 border border-white/10 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-mono text-white">Validation Checklist</h2>
          <ul className="text-white/70 text-sm font-sans space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-electric-cyan">1.</span>
              <span>Verify all form fields (name, email, company, message) render correctly</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-electric-cyan">2.</span>
              <span>Enter an invalid email (e.g., "notanemail") and blur - error should appear</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-electric-cyan">3.</span>
              <span>With invalid fields, submit button should be disabled (opacity reduced)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-electric-cyan">4.</span>
              <span>Fill valid data: name (2+ chars), valid email, message (10+ chars)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-electric-cyan">5.</span>
              <span>Submit button should enable - click to see submission data below</span>
            </li>
          </ul>
        </div>

        {/* Contact Form with scroll animation */}
        <AnimateOnScroll variant="fadeUp">
          <div className="bg-space-blue-50/30 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h2 className="text-xl font-mono text-coral mb-6">Contact Form</h2>
            <ContactForm onSubmit={handleSubmit} />
          </div>
        </AnimateOnScroll>

        {/* Submission feedback */}
        {lastSubmission && (
          <AnimateOnScroll variant="scaleUp">
            <div className="bg-electric-cyan/10 border border-electric-cyan/30 rounded-xl p-6 space-y-3">
              <h2 className="text-lg font-mono text-electric-cyan flex items-center gap-2">
                <span className="text-green-400">✓</span>
                Form Submitted ({submissionCount}x)
              </h2>
              <pre className="text-white/70 text-sm font-mono bg-space-blue-200/50 p-4 rounded-lg overflow-auto">
{JSON.stringify(lastSubmission, null, 2)}
              </pre>
            </div>
          </AnimateOnScroll>
        )}

        {/* Scroll test section */}
        <div className="h-[50vh] flex items-center justify-center border-t border-white/10">
          <p className="text-white/40 font-mono text-sm">
            Scroll down to test AnimateOnScroll integration
          </p>
        </div>

        <AnimateOnScroll variant="fadeUp" delay={0.2}>
          <div className="bg-coral/10 border border-coral/30 rounded-xl p-6">
            <h2 className="text-xl font-mono text-coral mb-4">
              Scroll Animation Test
            </h2>
            <p className="text-white/70 text-sm font-sans">
              This section uses AnimateOnScroll to fade up when entering the viewport.
              If you can see this with a smooth animation, the T-310 dependency is working.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </main>
  );
}
