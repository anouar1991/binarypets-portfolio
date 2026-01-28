"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatUIProps {
  /** Array of messages to display */
  messages: Message[];
  /** Callback when user submits a message */
  onSendMessage: (content: string) => void;
  /** Whether the assistant is currently generating a response */
  isLoading?: boolean;
  /** Placeholder text for the input field */
  placeholder?: string;
  /** Additional CSS classes for the container */
  className?: string;
}

/**
 * Chat UI component with message bubbles and input field.
 * User messages appear right-aligned in coral, assistant messages left-aligned in cyan.
 * Auto-scrolls to the latest message and shows a loading indicator when awaiting response.
 *
 * @example
 * <ChatUI
 *   messages={messages}
 *   onSendMessage={(msg) => handleSend(msg)}
 *   isLoading={isWaiting}
 * />
 */
export default function ChatUI({
  messages,
  onSendMessage,
  isLoading = false,
  placeholder = "Type your message...",
  className = "",
}: ChatUIProps) {
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  /**
   * Handle form submission
   */
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    onSendMessage(trimmed);
    setInputValue("");
    inputRef.current?.focus();
  }

  return (
    <div
      className={`flex flex-col bg-space-blue-50/50 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden ${className}`}
    >
      {/* Messages container - responsive padding and height constraints */}
      <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 min-h-[250px] md:min-h-[300px] max-h-[400px] md:max-h-[500px]">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </AnimatePresence>

        {/* Loading indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-cyan/20 flex items-center justify-center">
              <span className="text-electric-cyan text-xs font-mono">AI</span>
            </div>
            <div className="bg-space-blue-200/60 rounded-2xl rounded-tl-sm px-4 py-3 border border-electric-cyan/20">
              <LoadingDots />
            </div>
          </motion.div>
        )}

        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      {/* Input form - responsive padding */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-3 md:p-4 border-t border-white/10 bg-space-blue-100/30"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="flex-1 min-w-0 bg-space-blue-200/50 border border-white/10 rounded-lg px-3 md:px-4 py-2 md:py-2.5 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:border-electric-cyan/50 focus:ring-1 focus:ring-electric-cyan/30 disabled:opacity-50 transition-colors"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="flex-shrink-0 px-3 md:px-4 py-2 md:py-2.5 bg-electric-cyan text-space-blue font-mono font-semibold text-sm rounded-lg hover:bg-electric-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}

/**
 * Individual message bubble component
 */
function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-coral/20" : "bg-electric-cyan/20"
        }`}
      >
        <span
          className={`text-xs font-mono ${
            isUser ? "text-coral" : "text-electric-cyan"
          }`}
        >
          {isUser ? "You" : "AI"}
        </span>
      </div>

      {/* Message bubble */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl border ${
          isUser
            ? "bg-coral/10 border-coral/30 rounded-tr-sm text-white"
            : "bg-space-blue-200/60 border-electric-cyan/20 rounded-tl-sm text-white/90"
        }`}
      >
        <p className="text-sm font-sans leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Animated loading dots for assistant thinking state
 */
function LoadingDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 bg-electric-cyan rounded-full"
          animate={{
            y: [0, -4, 0],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
}
