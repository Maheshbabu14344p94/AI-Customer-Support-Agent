import { ReasoningLog } from "@/types";

const reasoningLogs: ReasoningLog[] = [];

const MAX_LOGS = 100;

export function addLog(
  type: ReasoningLog["type"],
  message: string
): ReasoningLog {
  const log: ReasoningLog = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type,
    message,
  };

  reasoningLogs.push(log);

  // Keep only the latest logs in memory
  if (reasoningLogs.length > MAX_LOGS) {
    reasoningLogs.splice(
      0,
      reasoningLogs.length - MAX_LOGS
    );
  }

  console.log(`[${type}] ${message}`);

  return log;
}

export function getLogs(): ReasoningLog[] {
  // Latest event first
  return [...reasoningLogs].reverse();
}

export function clearLogs(): void {
  reasoningLogs.length = 0;

  console.log("[INFO] Agent execution logs cleared.");
}