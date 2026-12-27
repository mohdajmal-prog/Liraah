"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Sparkles,
  RotateCcw,
  Minus,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { useAIChat, SUGGESTED_PROMPTS } from "@/context/AIChatContext";
import { AIProductCard, AIComparisonCards } from "@/components/ai/AIProductCard";
import { cn } from "@/lib/utils";

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[#047857]"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

function ChatBubble({ msg }: { msg: ReturnType<typeof useAIChat>["messages"][number] }) {
  const isUser = msg.role === "user";

  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("max-w-[88%]", isUser ? "items-end" : "items-start", "flex flex-col gap-2")}>
        {/* Bubble */}
        <div
          className={cn(
            "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
            isUser
              ? "bg-[#064E3B] text-white rounded-br-sm"
              : msg.isError
              ? "bg-red-50 border border-red-200 text-red-700 rounded-bl-sm"
              : "bg-[#ECFDF5] border border-[#D1FAE5] text-[#064E3B] rounded-bl-sm"
          )}
        >
          {msg.isLoading ? <TypingDots /> : msg.content}
        </div>

        {/* Product recommendations */}
        {!msg.isLoading && msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
          <div className="w-full space-y-2">
            {msg.recommendedProducts.map((product) => (
              <AIProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Comparison */}
        {!msg.isLoading && msg.comparisonProducts && msg.comparisonProducts.length >= 2 && (
          <div className="w-full">
            <AIComparisonCards products={msg.comparisonProducts} />
          </div>
        )}

        {/* Follow-up question */}
        {!msg.isLoading && msg.followUpQuestion && (
          <p className="text-[11px] text-[#64748B] italic px-1">{msg.followUpQuestion}</p>
        )}
      </div>
    </div>
  );
}

function ChatWindow({ onClose, onMinimise }: { onClose: () => void; onMinimise: () => void }) {
  const { messages, isLoading, isConfigured, sendMessage, clearConversation } = useAIChat();
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showSuggestions = messages.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 16 }}
      transition={{ type: "spring", stiffness: 340, damping: 28 }}
      className="flex flex-col overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white shadow-[0_24px_64px_-16px_rgba(18,61,42,0.28)]"
      style={{ width: "min(380px, calc(100vw - 24px))", height: "min(580px, calc(100dvh - 120px))" }}
    >
      {/* Header */}
      <div className="liraah-primary-gradient flex items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">LIRAAH AI</p>
            <p className="text-[10px] text-white/75 mt-0.5">
              {isConfigured === false ? "Setup required" : isConfigured ? "Online" : "Personal Shopping Companion"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearConversation}
              title="New conversation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onMinimise}
            title="Minimise"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3">
        {/* Welcome */}
        {showSuggestions && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#D1FAE5] px-3.5 py-3 rounded-bl-sm">
              <p className="text-sm text-[#064E3B] leading-relaxed">
                👋 Hi! I&apos;m your LIRAAH shopping assistant. Tell me what you&apos;re looking for — your budget, who it&apos;s for, or what you need it for.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] px-1">
                Try asking
              </p>
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="block w-full rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-2 text-left text-xs font-medium text-[#064E3B] hover:border-[#047857] hover:bg-[#ECFDF5] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <Link
              href="/ai-shopping"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D1FAE5] py-2 text-xs font-semibold text-[#047857] hover:bg-[#ECFDF5] transition-colors"
            >
              <span>Open full AI Shopping page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {messages.map((msg) => (
          <ChatBubble key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-[#D1FAE5] bg-white px-3 py-3">
        <div className="flex items-end gap-2 rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-2 focus-within:border-[#047857] focus-within:bg-white transition-colors">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about products…"
            rows={1}
            disabled={isLoading}
            className="flex-1 resize-none bg-transparent text-sm text-[#064E3B] placeholder:text-[#64748B] focus:outline-none disabled:opacity-50 max-h-24"
            style={{ lineHeight: "1.5" }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#064E3B] text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#047857]"
            aria-label="Send message"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[10px] text-[#64748B]">
          Recommendations are based on the LIRAAH catalogue only.
        </p>
      </div>
    </motion.div>
  );
}

export function AIFloatingButton() {
  const { isOpen, setOpen } = useAIChat();
  const [minimised, setMinimised] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    setMinimised(false);
  };

  const handleClose = () => {
    setOpen(false);
    setMinimised(false);
  };

  const handleMinimise = () => {
    setMinimised(true);
    setOpen(false);
  };

  return (
    <div
      className="fixed z-50 flex flex-col items-end gap-3"
      style={{
        bottom: "max(80px, calc(env(safe-area-inset-bottom) + 80px))",
        right: "max(16px, env(safe-area-inset-right))",
      }}
    >
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && !minimised && (
          <ChatWindow onClose={handleClose} onMinimise={handleMinimise} />
        )}
      </AnimatePresence>

      {/* Floating trigger button */}
      <AnimatePresence>
        {(!isOpen || minimised) && (
          <motion.button
            key="fab"
            type="button"
            onClick={handleOpen}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open LIRAAH AI Shopping Assistant"
            className="relative flex h-14 w-14 items-center justify-center rounded-full liraah-primary-gradient shadow-[0_8px_32px_-8px_rgba(18,61,42,0.55)] cursor-pointer"
          >
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-full bg-[#047857]/30"
              animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <Sparkles className="h-6 w-6 text-white" />
            {minimised && (
              <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#047857] ring-2 ring-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Close button when chat is open */}
      <AnimatePresence>
        {isOpen && !minimised && (
          <motion.button
            key="close-fab"
            type="button"
            onClick={handleClose}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Close AI assistant"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#D1FAE5] shadow-md text-[#064E3B] hover:bg-[#ECFDF5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
