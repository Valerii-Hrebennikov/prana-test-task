import { useMemo, useState } from "react";
import { useInterval } from "./useInterval";

export type LiveMetrics = {
  cpu: number; // 0..100
  memory: number; // 0..100
  activeSessions: number; // >=0
};

export type LiveMetricsSeries = {
  cpu: number[];
  memory: number[];
  sessions: number[];
};

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function clamp100(x: number) {
  return Math.max(0, Math.min(100, Math.round(x)));
}

function nextDrifted(prev: number, drift: number, noise: number, min: number, max: number) {
  const n = (Math.random() * 2 - 1) * noise;
  const d = (Math.random() * 2 - 1) * drift;
  const next = prev + n + d;
  return Math.max(min, Math.min(max, next));
}

export function useLiveMetrics(pollMs: number = 5000, historySize: number = 30) {
  const [isLive, setIsLive] = useState(true);

  const [state, setState] = useState<LiveMetrics>(() => ({
    cpu: clamp100(35 + Math.random() * 20),
    memory: clamp100(55 + Math.random() * 15),
    activeSessions: Math.floor(60 + Math.random() * 80),
  }));

  const [series, setSeries] = useState<LiveMetricsSeries>(() => ({
    cpu: [state.cpu],
    memory: [state.memory],
    sessions: [state.activeSessions],
  }));

  useInterval(
    () => {
      setState((prev) => {
        const next: LiveMetrics = {
          cpu: clamp100(nextDrifted(prev.cpu, 6, 8, 2, 99)),
          memory: clamp100(nextDrifted(prev.memory, 4, 5, 8, 99)),
          activeSessions: Math.max(
            0,
            Math.round(nextDrifted(prev.activeSessions, 10, 14, 0, 500))
          ),
        };
        setSeries((s) => ({
          cpu: [...s.cpu.slice(-(historySize - 1)), next.cpu],
          memory: [...s.memory.slice(-(historySize - 1)), next.memory],
          sessions: [...s.sessions.slice(-(historySize - 1)), next.activeSessions],
        }));
        return next;
      });
    },
    isLive ? pollMs : null
  );

  const maxSessions = useMemo(() => {
    const m = Math.max(...series.sessions);
    return Math.max(50, m);
  }, [series.sessions]);

  const normalizedSessionsSeries = useMemo(
    () => series.sessions.map((v) => clamp01(v / maxSessions) * 100),
    [series.sessions, maxSessions]
  );

  return {
    isLive,
    setIsLive,
    metrics: state,
    series: { cpu: series.cpu, memory: series.memory, sessions: normalizedSessionsSeries },
    maxSessions,
  };
}

