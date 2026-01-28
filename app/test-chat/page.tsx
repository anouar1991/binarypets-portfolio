"use client";

import ChatUI from "@/components/ChatUI";
import { useChat } from "@/hooks/useChat";

/**
 * Test page for ChatUI and useChat hook validation.
 * Demonstrates message persistence, loading states, and message appending.
 */
export default function TestChatPage() {
  const { messages, isLoading, addMessage, setLoading, addAssistantResponse } = useChat({
    initialMessages: [
      {
        id: "initial-1",
        role: "assistant",
        content: "Hello! I'm a BinaryPets AI assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ],
  });

  /**
   * Handle sending a message - uses the useChat hook functions
   */
  async function handleSendMessage(content: string) {
    // Add user message using the hook
    addMessage("user", content);

    // Show loading state
    setLoading(true);

    // Simulate async response delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add assistant response using the hook
    addAssistantResponse(
      `You said: "${content}"\n\nThis is a mock response demonstrating the useChat hook. Messages persist in state and loading indicators show during response generation.`
    );

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-space-blue p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-mono text-electric-cyan mb-2">
          Chat State Management Test
        </h1>
        <p className="text-white/60 mb-8 font-sans">
          Testing useChat hook: message persistence, loading states, and message appending.
        </p>

        {/* Chat UI Component with useChat hook */}
        <ChatUI
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          placeholder="Type multiple messages to test state persistence..."
          className="h-[600px]"
        />

        {/* State debug info */}
        <div className="mt-4 p-4 rounded-lg border border-electric-cyan/20 bg-space-blue-50/30">
          <h3 className="text-sm font-mono text-electric-cyan mb-2">State Debug</h3>
          <div className="text-xs text-white/60 font-mono space-y-1">
            <p>Messages count: <span className="text-coral">{messages.length}</span></p>
            <p>Loading: <span className={isLoading ? "text-yellow-400" : "text-green-400"}>{isLoading ? "YES" : "NO"}</span></p>
          </div>
        </div>

        {/* Validation checklist */}
        <div className="mt-4 p-4 rounded-lg border border-white/10 bg-space-blue-50/30">
          <h2 className="text-lg font-mono text-coral mb-4">T-410 Validation Checklist</h2>
          <ul className="space-y-2 text-sm text-white/70 font-sans">
            <li>✓ Messages persist in state (check count above)</li>
            <li>✓ Loading indicator shows during response (observe YES/NO above)</li>
            <li>✓ New messages append to history (send multiple messages)</li>
            <li>✓ useChat hook manages all state externally</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
