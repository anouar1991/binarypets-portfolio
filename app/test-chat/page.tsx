"use client";

import ChatUI from "@/components/ChatUI";
import { useChat } from "@/hooks/useChat";
import { getMockResponse, SUGGESTED_QUESTIONS } from "@/lib/mockResponses";

/**
 * Test page for T-420 mock AI responses validation.
 * Demonstrates pattern-matching responses for common BinaryPets questions.
 */
export default function TestChatPage() {
  const { messages, isLoading, sendMessage } = useChat({
    initialMessages: [
      {
        id: "initial-1",
        role: "assistant",
        content:
          "Hello! I'm the BinaryPets demo assistant. Ask me about our tech stack, services, or anything else!",
        timestamp: new Date(),
      },
    ],
    // Connect the mock response handler
    onRequestResponse: getMockResponse,
  });

  return (
    <main className="min-h-screen bg-space-blue p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-mono text-electric-cyan mb-2">
          Mock AI Responses Test
        </h1>
        <p className="text-white/60 mb-6 font-sans">
          Testing T-420: Pattern-matching responses for the demo chatbot.
        </p>

        {/* Suggested questions */}
        <div className="mb-6">
          <h3 className="text-sm font-mono text-white/50 mb-3">
            Try asking:
          </h3>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((question, i) => (
              <button
                key={i}
                onClick={() => sendMessage(question)}
                disabled={isLoading}
                className="px-3 py-1.5 text-xs font-sans rounded-full border border-electric-cyan/30 text-electric-cyan/80 hover:bg-electric-cyan/10 hover:border-electric-cyan/50 transition-colors disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Chat UI Component with mock responses */}
        <ChatUI
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
          placeholder="Ask about tech stack, services, security..."
          className="h-[500px]"
        />

        {/* State debug info */}
        <div className="mt-4 p-4 rounded-lg border border-electric-cyan/20 bg-space-blue-50/30">
          <h3 className="text-sm font-mono text-electric-cyan mb-2">
            State Debug
          </h3>
          <div className="text-xs text-white/60 font-mono space-y-1">
            <p>
              Messages count:{" "}
              <span className="text-coral">{messages.length}</span>
            </p>
            <p>
              Loading:{" "}
              <span className={isLoading ? "text-yellow-400" : "text-green-400"}>
                {isLoading ? "YES" : "NO"}
              </span>
            </p>
          </div>
        </div>

        {/* Validation checklist */}
        <div className="mt-4 p-4 rounded-lg border border-white/10 bg-space-blue-50/30">
          <h2 className="text-lg font-mono text-coral mb-4">
            T-420 Validation Checklist
          </h2>
          <ul className="space-y-2 text-sm text-white/70 font-sans">
            <li>
              ✓ Bot responds to &quot;tech stack&quot; question with
              FastAPI/LangGraph details
            </li>
            <li>
              ✓ Bot responds to &quot;services&quot; question with agent types
            </li>
            <li>
              ✓ Unknown questions get helpful fallback response
            </li>
            <li>✓ Artificial delay creates realistic &quot;thinking&quot; feel</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
