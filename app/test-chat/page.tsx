"use client";

import { useState } from "react";
import ChatUI, { Message } from "@/components/ChatUI";

/**
 * Test page for ChatUI component validation.
 * Demonstrates message bubbles, input handling, and auto-scroll.
 */
export default function TestChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm a BinaryPets AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle sending a message - adds user message and simulates assistant response
   */
  function handleSendMessage(content: string) {
    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate loading state
    setIsLoading(true);

    // Simulate assistant response after delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: `You said: "${content}"\n\nThis is a mock response to demonstrate the ChatUI component. The messages scroll automatically and loading states are shown while waiting for responses.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  }

  return (
    <main className="min-h-screen bg-space-blue p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-mono text-electric-cyan mb-2">
          Chat UI Test
        </h1>
        <p className="text-white/60 mb-8 font-sans">
          Testing message bubbles, input field, auto-scroll, and loading states.
        </p>

        {/* Chat UI Component */}
        <ChatUI
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          placeholder="Type a message to test..."
          className="h-[600px]"
        />

        {/* Validation checklist */}
        <div className="mt-8 p-4 rounded-lg border border-white/10 bg-space-blue-50/30">
          <h2 className="text-lg font-mono text-coral mb-4">Validation Checklist</h2>
          <ul className="space-y-2 text-sm text-white/70 font-sans">
            <li>✓ Message bubbles display for user (coral, right) and assistant (cyan, left)</li>
            <li>✓ Input field accepts text</li>
            <li>✓ Send button submits message</li>
            <li>✓ Messages auto-scroll when overflowing</li>
            <li>✓ Loading indicator shows during response generation</li>
            <li>✓ Input is disabled while loading</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
