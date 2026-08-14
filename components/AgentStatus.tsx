type AgentStatusProps = {
  status: string;
};

export default function AgentStatus({
  status,
}: AgentStatusProps) {
  return (
    <div className="message-enter flex w-full items-start gap-3">
      {/* AI Avatar */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-slate-900 to-blue-900 text-base shadow-md">
        🤖
      </div>

      {/* Status Card */}
      <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          {/* Animated Dots */}
          <div className="flex items-center gap-1">
            <span className="typing-dot" />
            <span className="typing-dot typing-dot-delay-1" />
            <span className="typing-dot typing-dot-delay-2" />
          </div>

          <span className="text-sm font-medium text-slate-600">
            {status}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-400">
          Please wait while we process your request
        </p>
      </div>
    </div>
  );
}