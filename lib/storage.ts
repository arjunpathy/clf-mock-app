import { Attempt, QueueState } from "@/lib/types";

const ATTEMPTS_KEY = "clf-mock-attempts";
const QUEUE_KEY = "clf-mock-queue";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function loadAttempts(): Attempt[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(ATTEMPTS_KEY);
  if (!raw) return [];
  try {
    const parsed: Attempt[] = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: Attempt): void {
  if (!isBrowser()) return;
  const existing = loadAttempts();
  const updated = existing.concat([attempt]);
  window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(updated));
}

export function clearHistory(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(ATTEMPTS_KEY);
  window.localStorage.removeItem(QUEUE_KEY);
}

export function loadQueueState(): QueueState | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(QUEUE_KEY);
  if (!raw) return null;
  try {
    const parsed: QueueState = JSON.parse(raw);
    if (!Array.isArray(parsed.order) || typeof parsed.position !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveQueueState(state: QueueState): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(QUEUE_KEY, JSON.stringify(state));
}
