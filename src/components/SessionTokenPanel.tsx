import React from "react";
import { useSessionToken } from "../hooks/useSessionToken";
import { formatDateTime, formatDuration } from "../utils/time";
import { Button } from "./ui/Button";
import { Panel } from "./ui/Panel";

export function SessionTokenPanel() {
  const { state, clearCache } = useSessionToken();

  return (
    <Panel
      title="Session Token"
      right={
        <Button variant="danger" onClick={clearCache}>
          Clear Cache
        </Button>
      }
    >
      <div className="space-y-3">
        <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
          <div className="text-[11px] font-semibold tracking-wide text-slate-400">
            cache_token
          </div>
          <div className="mt-1 break-all font-mono text-xs text-slate-100">
            {state.token}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/30 p-3">
            <div className="text-[11px] font-semibold tracking-wide text-slate-400">
              Created at
            </div>
            <div className="mt-1 text-sm text-slate-100">
              {formatDateTime(state.createdAtMs)}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/30 p-3">
            <div className="text-[11px] font-semibold tracking-wide text-slate-400">
              Age
            </div>
            <div className="mt-1 text-sm text-slate-100">
              {formatDuration(state.ageMs)}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/30 p-3">
            <div className="text-[11px] font-semibold tracking-wide text-slate-400">
              Safety
            </div>
            <div className="mt-1 text-sm text-slate-100">
              stored in localStorage
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

