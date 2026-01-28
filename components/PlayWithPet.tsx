"use client";

import ChatUI from "@/components/ChatUI";
import GlassCard from "@/components/GlassCard";
import DecodeText from "@/components/DecodeText";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useChat } from "@/hooks/useChat";
import { getMockResponse, SUGGESTED_QUESTIONS } from "@/lib/mockResponses";

/**
 * "Play with a Pet" demo section showcasing the interactive chatbot.
 * Combines GlassCard styling with the ChatUI and mock AI responses
 * to let visitors experience BinaryPets AI capabilities firsthand.
 */
export default function PlayWithPet() {
  const { messages, isLoading, sendMessage } = useChat({
    onRequestResponse: getMockResponse,
  });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Section Header with Decode Effect */}
      <AnimateOnScroll variant="fadeUp" className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-4">
          <DecodeText text="Play with a Pet" triggerOnView />
        </h2>
        <p className="text-lg text-gray-300 font-sans max-w-2xl mx-auto">
          Experience our AI in action. Ask questions about our services,
          tech stack, or how we can help your business.
        </p>
      </AnimateOnScroll>

      {/* Chat Demo in Glass Card - responsive height for mobile */}
      <AnimateOnScroll variant="scaleUp" delay={0.2}>
        <GlassCard
          className="p-4 md:p-6"
          maxTilt={5}
          bgColor="rgba(10, 22, 40, 0.7)"
          blurPx={16}
        >
          <ChatUI
            messages={messages}
            onSendMessage={sendMessage}
            isLoading={isLoading}
            placeholder="Ask me about BinaryPets..."
            className="h-[350px] md:h-[400px]"
          />
        </GlassCard>
      </AnimateOnScroll>

      {/* Suggested Questions - responsive layout for mobile */}
      <AnimateOnScroll variant="fadeUp" delay={0.4} className="mt-6 md:mt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400 font-sans mb-3 md:mb-4">
            Not sure what to ask? Try one of these:
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-2">
            {SUGGESTED_QUESTIONS.slice(0, 4).map((question, index) => (
              <button
                key={index}
                onClick={() => sendMessage(question)}
                disabled={isLoading}
                className="px-3 md:px-4 py-2 text-xs md:text-sm font-sans bg-space-blue-200/50 text-gray-300 border border-white/10 rounded-lg hover:border-electric-cyan/50 hover:text-electric-cyan transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </AnimateOnScroll>

      {/* Call to Action */}
      <AnimateOnScroll variant="fadeUp" delay={0.6} className="mt-12 text-center">
        <p className="text-gray-400 font-sans mb-4">
          Want to discuss your specific needs?
        </p>
        <a
          href="#contact"
          className="inline-block px-6 py-3 bg-coral/20 text-coral border border-coral/30 font-mono font-semibold rounded-lg hover:bg-coral/30 hover:border-coral/50 transition-colors"
        >
          Talk to a Human →
        </a>
      </AnimateOnScroll>
    </div>
  );
}
