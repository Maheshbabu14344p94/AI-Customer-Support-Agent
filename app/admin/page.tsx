import Link from "next/link";
import ReasoningLogs from "@/components/ReasoningLogs";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Administration
            </p>

            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              AI Agent Dashboard
            </h1>

            <p className="mt-2 text-slate-600">
              Monitor refund requests and agent execution activity.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white transition hover:bg-blue-700"
          >
            ← Customer Chat
          </Link>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Agent Status</p>
            <p className="mt-2 font-bold text-green-600">● Online</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Tools Available</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">4</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Policy Rules</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">6</p>
          </div>
        </div>

        <ReasoningLogs />
      </div>
    </main>
  );
}