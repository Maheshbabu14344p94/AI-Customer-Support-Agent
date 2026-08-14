"use client";

import { useEffect } from "react";
import ChatInterface from "@/components/ChatInterface";
import ReasoningLogs from "@/components/ReasoningLogs";

export default function Home() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-125 w-125 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-100 w-100 rounded-full bg-indigo-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero */}
        <div className="mb-8 text-center sm:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-600 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            AI-POWERED CUSTOMER SUPPORT
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Refund support,
            <span className="block bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              simplified.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Get intelligent assistance for refund requests with secure customer
            data lookup, order verification, and policy-based eligibility
            validation.
          </p>
        </div>

        {/* Chat */}
        <ChatInterface />

        {/* Demo Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                ✓
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Try an approved refund
                </p>

                <p className="mt-1 font-mono text-xs text-slate-500">
                  CUST-001 + ORD-1001
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                ✕
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Try a denied refund
                </p>

                <p className="mt-1 font-mono text-xs text-slate-500">
                  CUST-003 + ORD-1003
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Execution Logs */}
        <section className="mt-8">
          <ReasoningLogs />
        </section>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-slate-400">
          Secure AI Agent • CRM Tool Integration • Deterministic Policy
          Validation
        </p>
      </div>
    </main>
  );
}