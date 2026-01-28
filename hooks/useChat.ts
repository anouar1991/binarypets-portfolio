"use client";

import { useState, useCallback } from "react";
import { Message } from "@/components/ChatUI";

interface UseChatOptions {
  /** Initial messages to populate the chat */
  initialMessages?: Message[];
  /** Callback invoked when a user sends a message */
  onUserMessage?: (content: string) => void;
  /** Callback invoked when requesting an assistant response */
  onRequestResponse?: (messages: Message[]) => Promise<string> | string;
}

interface UseChatReturn {
  /** Array of all messages in the conversation */
  messages: Message[];
  /** Whether the assistant is currently generating a response */
  isLoading: boolean;
  /** Add a new message to the conversation */
  addMessage: (role: "user" | "assistant", content: string) => Message;
  /** Send a user message and optionally trigger response handler */
  sendMessage: (content: string) => Promise<void>;
  /** Set the loading state manually */
  setLoading: (loading: boolean) => void;
  /** Clear all messages and reset state */
  clearMessages: () => void;
  /** Add an assistant response directly */
  addAssistantResponse: (content: string) => Message;
}

/**
 * Custom hook for managing chat conversation state.
 * Handles message history, loading states, and message submission flow.
 *
 * @example
 * const { messages, isLoading, sendMessage } = useChat({
 *   onRequestResponse: async (msgs) => {
 *     const response = await fetchAIResponse(msgs);
 *     return response.text;
 *   }
 * });
 */
export function useChat(options: UseChatOptions = {}): UseChatReturn {
  const { initialMessages = [], onUserMessage, onRequestResponse } = options;

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Generate a unique ID for messages
   */
  const generateId = useCallback(() => {
    return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  /**
   * Add a new message to the conversation
   */
  const addMessage = useCallback(
    (role: "user" | "assistant", content: string): Message => {
      const newMessage: Message = {
        id: generateId(),
        role,
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newMessage]);
      return newMessage;
    },
    [generateId]
  );

  /**
   * Add an assistant response
   */
  const addAssistantResponse = useCallback(
    (content: string): Message => {
      return addMessage("assistant", content);
    },
    [addMessage]
  );

  /**
   * Send a user message and trigger response handling
   */
  const sendMessage = useCallback(
    async (content: string): Promise<void> => {
      if (!content.trim()) return;

      // Add user message
      addMessage("user", content);

      // Call user message callback if provided
      onUserMessage?.(content);

      // If response handler is provided, invoke it
      if (onRequestResponse) {
        setIsLoading(true);

        try {
          // Get current messages including the new one
          const currentMessages = [...messages, {
            id: generateId(),
            role: "user" as const,
            content,
            timestamp: new Date(),
          }];

          const response = await onRequestResponse(currentMessages);
          addMessage("assistant", response);
        } catch (error) {
          console.error("Error getting assistant response:", error);
          addMessage(
            "assistant",
            "I apologize, but I encountered an error. Please try again."
          );
        } finally {
          setIsLoading(false);
        }
      }
    },
    [addMessage, generateId, messages, onRequestResponse, onUserMessage]
  );

  /**
   * Set loading state manually
   */
  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  /**
   * Clear all messages
   */
  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    addMessage,
    sendMessage,
    setLoading,
    addAssistantResponse,
    clearMessages,
  };
}
