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

type SpeechRecognitionEvent = Event & {
  results: SpeechRecognitionResultList;
};

type SpeechRecognitionErrorEvent = Event & {
  error: string;
};

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionInstance;
}

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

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
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  /**
   * Convert spoken number words into digits.
   *
   * Examples:
   * "one" -> "1"
   * "zero zero one" -> "001"
   */
  function convertNumberWords(text: string): string {
    const numberMap: Record<string, string> = {
      zero: "0",
      one: "1",
      two: "2",
      three: "3",
      four: "4",
      five: "5",
      six: "6",
      seven: "7",
      eight: "8",
      nine: "9",
    };

    return text
      .split(/\s+/)
      .map((word) => {
        const cleanedWord = word.toLowerCase().replace(/[^\w]/g, "");
        return numberMap[cleanedWord] ?? word;
      })
      .join(" ");
  }

  /**
   * Normalize voice-recognized Customer and Order IDs.
   *
   * Examples:
   *
   * customer cost 001 -> customer CUST-001
   * customer cust 001 -> customer CUST-001
   * customer 1 -> customer CUST-001
   * customer zero zero three -> customer CUST-003
   *
   * order body 1001 -> order ORD-1001
   * order 1001 -> order ORD-1001
   * order 1 -> order ORD-1001
   * order three -> order ORD-1003
   */
  function normalizeVoiceInput(transcript: string): string {
    let normalized = convertNumberWords(transcript)
      .toUpperCase()
      .replace(/[.,!?]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    /**
     * Normalize common speech recognition mistakes for Customer.
     *
     * CUST can sometimes become:
     * - COST
     * - CAST
     * - CUSTOMER
     * - CUST
     */
    normalized = normalized.replace(
      /\b(CUSTOMER|CUST|COST|CAST)\s*(?:-|_|\s)*(\d{1,3})\b/gi,
      (_, __, id: string) => {
        return `CUST-${id.padStart(3, "0")}`;
      }
    );

    /**
     * Handle spoken format:
     * "customer 1"
     * "customer 001"
     */
    normalized = normalized.replace(
      /\bCUSTOMER\s+(?:NUMBER\s+)?(\d{1,3})\b/gi,
      (_, id: string) => {
        return `CUSTOMER CUST-${id.padStart(3, "0")}`;
      }
    );

    /**
     * Normalize common speech recognition mistakes for Order.
     *
     * ORD can sometimes become:
     * - ORDER
     * - BODY
     * - ORD
     */
    normalized = normalized.replace(
      /\b(ORDER|ORD|BODY)\s*(?:-|_|\s)*(\d{1,4})\b/gi,
      (_, __, id: string) => {
        let orderNumber = Number(id);

        /**
         * If the user says only:
         * order 1 -> ORD-1001
         * order 2 -> ORD-1002
         * order 3 -> ORD-1003
         */
        if (id.length <= 3 && orderNumber > 0 && orderNumber < 1000) {
          return `ORD-${String(1000 + orderNumber).padStart(4, "0")}`;
        }

        return `ORD-${id.padStart(4, "0")}`;
      }
    );

    /**
     * Fix duplicated wording if speech recognition creates:
     * CUSTOMER CUST-001
     * This is valid and understandable, so we keep it.
     */

    return normalized;
  }

  // Initialize browser speech recognition
  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      let transcript = "";

      for (let index = 0; index < event.results.length; index++) {
        transcript += event.results[index][0].transcript;
      }

      const cleanedTranscript = normalizeVoiceInput(transcript.trim());

      setInput(cleanedTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (event.error === "not-allowed") {
        setStatus(
          "Microphone access was denied. Please allow microphone permission."
        );
      } else if (event.error === "no-speech") {
        setStatus("No speech detected. Please try again.");
      } else if (event.error === "aborted") {
        setStatus("");
      } else {
        setStatus("Voice input failed. Please try again.");
      }

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  // Auto-scroll inside the chat when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  function clearChat() {
    if (isLoading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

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
    setStatus("");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  }

  // Start / stop voice recognition
  function toggleVoiceInput() {
    if (!voiceSupported || isLoading) return;

    const recognition = recognitionRef.current;

    if (!recognition) {
      setStatus("Voice input is not available in this browser.");
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      setStatus("");
      return;
    }

    setStatus("Listening... Speak your refund request.");

    try {
      recognition.start();
      setIsListening(true);
    } catch (error) {
      console.error("Unable to start voice recognition:", error);

      setIsListening(false);
      setStatus("Unable to start microphone. Please try again.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!input.trim() || isLoading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    // Normalize once more before sending to the backend
    const userMessage = normalizeVoiceInput(input.trim());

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

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to process the refund request."
        );
      }

      let assistantMessage = data.message;

      if (data.success && typeof data.approved === "boolean") {
        if (data.approved) {
          assistantMessage = `REFUND APPROVED

${data.message}

Refund Amount: ₹${data.refundAmount}`;
        } else {
          assistantMessage = `REFUND DENIED

${data.message}`;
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

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Sorry, something went wrong while processing your request. Please try again.";

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: errorMessage,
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

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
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

          {!isLoading && status && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-center text-xs font-medium text-blue-600">
              {status}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-3 sm:p-4"
      >
        <div className="flex items-center gap-3">
          {/* Text Input */}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isListening
                ? "Listening... Speak your refund request"
                : "Ask about a refund..."
            }
            className="h-13 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
          />

          {/* Voice Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            disabled={isLoading || !voiceSupported}
            title={
              !voiceSupported
                ? "Voice input is not supported in this browser"
                : isListening
                ? "Stop listening"
                : "Start voice input"
            }
            aria-label={
              isListening ? "Stop voice input" : "Start voice input"
            }
            className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border text-lg transition active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50 ${
              isListening
                ? "animate-pulse border-red-200 bg-red-50 text-red-600 shadow-lg shadow-red-500/10"
                : "cursor-pointer border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            {isListening ? "🔴" : "🎤"}
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="h-13 min-w-27.5 cursor-pointer rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.02] hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {isLoading ? "Checking..." : "Send"}
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between px-1">
          <p className="text-xs text-slate-400">
            Press Enter to send your message.
          </p>

          {voiceSupported && (
            <p
              className={`text-xs font-medium ${
                isListening ? "text-red-500" : "text-slate-400"
              }`}
            >
              {isListening ? "● Listening..." : "🎤 Voice available"}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}