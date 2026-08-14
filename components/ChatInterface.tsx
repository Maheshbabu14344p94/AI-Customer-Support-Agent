"use client";

import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import ChatMessage from "./ChatMessage";
import AgentStatus from "./AgentStatus";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm your AI Customer Support Agent. I can help you check refund eligibility. Please provide your Customer ID and Order ID.",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Auto-scroll when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  function clearChat() {
    if (isLoading) return;

    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content:
          "Chat cleared. How can I help you with your refund request today?",
        timestamp: new Date(),
      },
    ]);

    setInput("");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: "user",
        content: userMessage,
        timestamp: new Date(),
      },
    ]);

    setInput("");
    setIsLoading(true);
    setStatus("AI Agent is checking your refund request...");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      let assistantMessage = data.message;

      if (data.success && typeof data.approved === "boolean") {
        if (data.approved) {
          assistantMessage = `REFUND APPROVED\n\n${data.message}\n\nRefund Amount: ₹${data.refundAmount}`;
        } else {
          assistantMessage = `REFUND DENIED\n\n${data.message}`;
        }
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            assistantMessage ||
            "Sorry, I couldn't process your request. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Sorry, something went wrong while processing your request. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setStatus("");

      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      const form = event.currentTarget.form;

      if (form) {
        form.requestSubmit();
      }
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-300/30">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-linear-to-r from-slate-950 via-slate-900 to-blue-950 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 text-xl shadow-lg shadow-blue-900/30">
            🤖
          </div>

          <div>
            <h2 className="font-semibold tracking-tight text-white">
              AI Customer Support
            </h2>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <p className="text-xs text-slate-300">
                Online • Refund & Order Assistance
              </p>
            </div>
          </div>
        </div>

        {/* Clear Chat */}
        <button
          type="button"
          onClick={clearChat}
          disabled={isLoading}
          className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear Chat
        </button>
      </div>

      {/* Messages */}
      <div className="h-140 overflow-y-auto bg-linear-to-b from-slate-50 to-blue-50/40 p-4 sm:p-6">
        <div className="space-y-5">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              timestamp={message.timestamp}
            />
          ))}

          {isLoading && <AgentStatus status={status} />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-3 sm:p-4"
      >
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about a refund..."
            className="h-13 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
          />

          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="h-13 min-w-27.5 cursor-pointer rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.02] hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {isLoading ? "Checking..." : "Send"}
          </button>
        </div>

        <p className="mt-2 px-1 text-xs text-slate-400">
          Press Enter to send your message.
        </p>
      </form>
    </div>
  );
}