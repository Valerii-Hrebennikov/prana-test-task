import { useEffect, useMemo, useState } from "react";
import { getWrittenAtMs, setItemWithMeta } from "../utils/storage";

export type SessionTokenState = {
  token: string;
  createdAtMs: number;
  ageMs: number;
};

const TOKEN_KEY = "cache_token";

function randomTokenHex(bytes: number) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function useSessionToken() {
  const [tick, setTick] = useState(0);

  const ensure = () => {
    let token = localStorage.getItem(TOKEN_KEY);
    let createdAtMs = getWrittenAtMs(TOKEN_KEY) ?? 0;
    if (!token) {
      token = randomTokenHex(32); // 64 hex chars
      createdAtMs = Date.now();
      setItemWithMeta(TOKEN_KEY, token, localStorage, createdAtMs);
    } else if (!createdAtMs) {
      createdAtMs = Date.now();
      setItemWithMeta(TOKEN_KEY, token, localStorage, createdAtMs);
    }
    return { token, createdAtMs };
  };

  const base = useMemo(() => ensure(), []);

  useEffect(() => {
    const id = window.setInterval(() => setTick((x) => x + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const state: SessionTokenState = {
    token: base.token,
    createdAtMs: base.createdAtMs,
    ageMs: Date.now() - base.createdAtMs,
  };

  const clearCache = () => {
    localStorage.clear();
    // regenerate token immediately
    const token = randomTokenHex(32);
    const createdAtMs = Date.now();
    setItemWithMeta(TOKEN_KEY, token, localStorage, createdAtMs);
    setTick((x) => x + 1);
    return { token, createdAtMs };
  };

  const refreshFromStorage = () => {
    const token = localStorage.getItem(TOKEN_KEY);
    const createdAtMs = getWrittenAtMs(TOKEN_KEY);
    if (token && createdAtMs) {
      setTick((x) => x + 1);
    }
  };

  return { state, clearCache, refreshFromStorage, tokenKey: TOKEN_KEY, tick };
}

