"use client";

import { useEffect, useState } from "react";
import { ReasoningLog } from "@/types";

const typeConfig: Record<
  ReasoningLog["type"],
  {
    label: string;
    icon: string;
    badge: string;
    dot: string;
  }
> = {
  INFO: {
    label: "Agent Activity",
    icon: "●",
    badge: "bg-blue-50 text-blue-700 border-blue-100",
    dot: "bg-blue-500",
  },
  TOOL_CALL: {
    label: "Tool Call",
    icon: "⚙",
    badge: "bg-violet-50 text-violet-700 border-violet-100",
    dot: "bg-violet-500",
  },
  SUCCESS: {
    label: "Success",
    icon: "✓",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
  WARNING: {
    label: "Warning",
    icon: "!",
    badge: "bg-amber-50 text-amber-700 border-amber-100",
    dot: "bg-amber-500",
  },
  ERROR: {
    label: "Error",
    icon: "×",
    badge: "bg-red-50 text-red-700 border-red-100",
    dot: "bg-red-500",
  },
  DECISION: {
    label: "Decision",
    icon: "◆",
    badge: "bg-slate-900 text-white border-slate-900",
    dot: "bg-slate-900",
  },
};

export default function ReasoningLogs() {
  const [logs, setLogs] = useState<ReasoningLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function fetchLogs(showRefreshing = false) {
    if (showRefreshing) {
      setIsRefreshing(true);
    }

    try {
      const response = await fetch("/api/logs", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch agent logs");
      }

      const data = await response.json();

      if (data.success) {
        setLogs(data.logs);
      }
    } catch (error) {
      console.error("Failed to fetch logs:", error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    fetchLogs();

    const interval = setInterval(() => {
      fetchLogs();
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
        <div className="border-b border-slate-100 px-6 py-5">
          <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
          <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-100" />
        </div>

        <div className="space-y-4 p-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex gap-4 rounded-xl border border-slate-100 p-4"
            >
              <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-100" />

              <div className="flex-1">
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />
                <div className="mt-3 h-3 w-24 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-slate-900 to-blue-800 text-sm shadow-lg shadow-blue-900/10">
              🤖
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Agent Activity
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                Live execution events and validation status
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => fetchLogs(true)}
          disabled={isRefreshing}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span
            className={
              isRefreshing
                ? "inline-block animate-spin"
                : "inline-block"
            }
          >
            ↻
          </span>

          {isRefreshing ? "Refreshing" : "Refresh"}
        </button>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>

          Live monitoring enabled
        </div>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          {logs.length} {logs.length === 1 ? "event" : "events"}
        </span>
      </div>

      {/* Logs */}
      <div className="max-h-150 overflow-y-auto bg-slate-50/40 p-5">
        {logs.length === 0 ? (
          <div className="flex min-h-75 flex-col items-center justify-center py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              🤖
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No agent activity yet
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Send a refund request from the customer chat. The agent's
              safe execution events will appear here in real time.
            </p>
          </div>
        ) : (
          <div className="relative space-y-3">
            {/* Timeline line */}
            <div className="absolute bottom-4 left-5 top-4 w-px bg-slate-200" />

            {logs.map((log) => {
              const config = typeConfig[log.type];

              return (
                <div
                  key={log.id}
                  className="relative flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
                >
                  {/* Timeline icon */}
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-4 border-white ${config.dot} text-sm font-bold text-white shadow-sm`}
                  >
                    {config.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${config.badge}`}
                      >
                        {config.label}
                      </span>

                      <time className="text-xs text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </time>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {log.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}