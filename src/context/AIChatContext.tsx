"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from "react";
import { type Product } from "@/data/catalog";
import { resolveProductIds } from "@/lib/ai-catalog";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProducts?: Product[];
  comparisonProducts?: Product[];
  followUpQuestion?: string;
  isLoading?: boolean;
  isError?: boolean;
  configured?: boolean;
}

interface AIChatContextValue {
  messages: ChatMessage[];
  isLoading: boolean;
  isConfigured: boolean | null; // null = unknown (first message not sent yet)
  sendMessage: (text: string) => Promise<void>;
  clearConversation: () => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const AIChatContext = createContext<AIChatContextValue | undefined>(undefined);

const SUGGESTED_PROMPTS = [
  "Find useful products under ₹200",
  "Suggest something for my desk",
  "Find a gift for my mother",
  "Show me everyday essentials",
  "Compare two products",
];

export { SUGGESTED_PROMPTS };

export function AIChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfigured, setIsConfigured] = useState<boolean | null>(null);
  const [isOpen, setOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const loadingMsg: ChatMessage = {
      id: `l-${Date.now()}`,
      role: "assistant",
      content: "",
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setIsLoading(true);

    // Build history for context (exclude loading messages)
    const history = messages
      .filter((m) => !m.isLoading)
      .map((m) => ({ role: m.role, content: m.content }));

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    try {
      const res = await fetch("/api/ai-shopping/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
        signal: abortRef.current.signal,
      });

      const data = await res.json();

      const recommendedProducts =
        data.recommendedProductIds?.length > 0
          ? resolveProductIds(data.recommendedProductIds)
          : [];

      const comparisonProducts =
        data.comparisonProductIds?.length > 0
          ? resolveProductIds(data.comparisonProductIds)
          : [];

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.message || "I couldn't process that. Please try again.",
        recommendedProducts,
        comparisonProducts,
        followUpQuestion: data.followUpQuestion,
        isError: !!data.error && data.error !== "not_configured",
        configured: data.configured,
      };

      setIsConfigured(data.configured ?? false);
      setMessages((prev) => [...prev.filter((m) => !m.isLoading), assistantMsg]);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      const errorMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: "assistant",
        content: "Something went wrong. Please try again.",
        isError: true,
        configured: true,
      };
      setMessages((prev) => [...prev.filter((m) => !m.isLoading), errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const clearConversation = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setIsLoading(false);
  }, []);

  return (
    <AIChatContext.Provider
      value={{
        messages,
        isLoading,
        isConfigured,
        sendMessage,
        clearConversation,
        isOpen,
        setOpen,
      }}
    >
      {children}
    </AIChatContext.Provider>
  );
}

export function useAIChat() {
  const ctx = useContext(AIChatContext);
  if (!ctx) throw new Error("useAIChat must be used inside AIChatProvider");
  return ctx;
}
