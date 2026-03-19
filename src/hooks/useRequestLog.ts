import { useMemo, useState } from "react";
import { useInterval } from "./useInterval";

export type RequestStatus = "success" | "error";

export type RequestLogEntry = {
  id: string;
  atMs: number;
  status: RequestStatus;
  latencyMs: number;
  url: string;
  httpStatus?: number;
  error?: string;
};

function uid() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

async function timedFetch(url: string, init?: RequestInit) {
  const t0 = performance.now();
  try {
    const res = await fetch(url, init);
    // Read some body to make it realistic; ignore content.
    await res.text().catch(() => undefined);
    const t1 = performance.now();
    return { ok: res.ok, httpStatus: res.status, latencyMs: Math.round(t1 - t0) };
  } catch (e) {
    const t1 = performance.now();
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, httpStatus: undefined, latencyMs: Math.round(t1 - t0), error: msg };
  }
}

export function useRequestLog(pollMs: number = 5000, maxEntries: number = 10) {
  const [isLive, setIsLive] = useState(true);
  const [entries, setEntries] = useState<RequestLogEntry[]>([]);

  const endpoint = useMemo(
    () => "https://jsonplaceholder.typicode.com/todos/1",
    []
  );

  const runRequest = async () => {
    const atMs = Date.now();

    // Small controlled failure rate to make "error" filter testable.
    const shouldFail = Math.random() < 0.2;
    const url = shouldFail ? `${endpoint}-does-not-exist` : endpoint;

    const result = await timedFetch(url, { cache: "no-store" });

    const entry: RequestLogEntry = {
      id: uid(),
      atMs,
      status: result.ok ? "success" : "error",
      latencyMs: result.latencyMs,
      url,
      httpStatus: result.httpStatus,
      error: "error" in result ? result.error : undefined,
    };

    setEntries((prev) => [entry, ...prev].slice(0, maxEntries));
    return entry;
  };

  useInterval(() => void runRequest(), isLive ? pollMs : null);

  return { entries, runRequest, isLive, setIsLive };
}

