import type { NextRequest } from "next/server";

type Window = { count: number; resetsAt: number };

const WINDOW_MS = 15 * 60 * 1000;
const MAX_KEYS = 10_000;
const windows = new Map<string, Window>();

const clientIp = (request: NextRequest) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

/**
 * Counts one attempt per visitor and returns whether it goes over the limit.
 * The counts live in this server's memory, so each running instance has its own.
 */
export function isRateLimited(request: NextRequest, action: string, limit: number) {
  const now = Date.now();
  if (windows.size >= MAX_KEYS) {
    for (const [key, entry] of windows) if (entry.resetsAt <= now) windows.delete(key);
    if (windows.size >= MAX_KEYS) windows.clear();
  }

  const key = `${action}:${clientIp(request)}`;
  const current = windows.get(key);
  if (!current || current.resetsAt <= now) {
    windows.set(key, { count: 1, resetsAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > limit;
}
