"use client";

import { useEffect, useState } from "react";

type ChatMessageProps = {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};

export default function ChatMessage({
  role,
  content,
  timestamp,
}: ChatMessageProps) {
  const isUser = role === "user";

  const isApproved = content.includes("REFUND APPROVED");
  const isDenied = content.includes("REFUND DENIED");

  // Prevent hydration mismatch between server and browser
  const [formattedTime, setFormattedTime] = useState("");

  useEffect(() => {
    const time = timestamp.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setFormattedTime(time);
  }, [timestamp]);

  return (
    <div
      className={`message-enter flex w-full gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-slate-900 to-blue-900 text-base shadow-md">
          🤖
        </div>
      )}

      {/* Message Content */}
      <div
        className={`flex max-w-[82%] flex-col ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        {/* Message Bubble */}
        <div
          className={`
            whitespace-pre-line
            rounded-2xl
            px-4
            py-3.5
            text-sm
            leading-6
            shadow-sm
            transition-all
            duration-200
            ${
              isUser
                ? "rounded-br-md bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-blue-500/20"
                : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-slate-200/60"
            }
            ${
              isApproved
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : ""
            }
            ${
              isDenied
                ? "border-red-200 bg-red-50 text-red-900"
                : ""
            }
          `}
        >
          {/* AI Label */}
          {!isUser && (
            <div
              className={`mb-1 text-xs font-semibold ${
                isApproved
                  ? "text-emerald-600"
                  : isDenied
                    ? "text-red-600"
                    : "text-slate-400"
              }`}
            >
              AI SUPPORT AGENT
            </div>
          )}

          {/* Approved Badge */}
          {isApproved && (
            <div className="mb-3 inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold tracking-wide text-emerald-700">
              <span>✓</span>
              APPROVED
            </div>
          )}

          {/* Denied Badge */}
          {isDenied && (
            <div className="mb-3 inline-flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1 text-xs font-bold tracking-wide text-red-700">
              <span>✕</span>
              DENIED
            </div>
          )}

          {/* Message */}
          <p>{content}</p>
        </div>

        {/* Timestamp */}
        <p
          className={`mt-1 px-1 text-[11px] ${
            isUser ? "text-right text-slate-400" : "text-slate-400"
          }`}
        >
          {formattedTime}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white shadow-md">
          U
        </div>
      )}
    </div>
  );
}