import React, { useMemo, useState } from "react";
import { useRequestLog, type RequestStatus } from "../hooks/useRequestLog";
import { formatDateTime } from "../utils/time";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Panel } from "./ui/Panel";

type Filter = "all" | RequestStatus;

export function RequestLogPanel() {
  const { entries, runRequest, isLive, setIsLive } = useRequestLog(5000, 10);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return entries;
    return entries.filter((e) => e.status === filter);
  }, [entries, filter]);

  return (
    <Panel
      title="Request Log"
      right={
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={isLive ? "live" : "warn"}>{isLive ? "Live" : "Paused"}</Badge>
          <Button variant="ghost" onClick={() => setIsLive((v) => !v)}>
            {isLive ? "Pause" : "Resume"}
          </Button>
          <Button variant="primary" onClick={() => void runRequest()}>
            Run request
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* <div className="text-xs text-slate-400">
            Last {Math.min(10, entries.length)} requests (auto every 5s)
          </div> */}
          <div className="flex items-center gap-2">
            <div className="text-[11px] font-semibold tracking-wide text-slate-400">
              Filter
            </div>
            <div className="inline-flex overflow-hidden rounded-md border border-slate-800 bg-slate-950/30">
              <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
                All
              </FilterButton>
              <FilterButton
                active={filter === "success"}
                onClick={() => setFilter("success")}
              >
                Success
              </FilterButton>
              <FilterButton active={filter === "error"} onClick={() => setFilter("error")}>
                Error
              </FilterButton>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <div className="grid grid-cols-12 gap-2 border-b border-slate-800 bg-slate-950/40 px-3 py-2 text-[11px] font-semibold tracking-wide text-slate-400">
            <div className="col-span-5">Time</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Latency</div>
            <div className="col-span-3 text-right">HTTP</div>
          </div>
          <div className="divide-y divide-slate-800 bg-slate-950/20">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-sm text-slate-400">
                No requests yet. Wait ~5s or click “Run request”.
              </div>
            ) : (
              filtered.map((e) => (
                <div
                  key={e.id}
                  className="grid grid-cols-12 gap-2 px-3 py-2 text-xs text-slate-200"
                >
                  <div className="col-span-5 min-w-0">
                    <div className="truncate">{formatDateTime(e.atMs)}</div>
                    <div className="truncate text-[11px] text-slate-500">{e.url}</div>
                    {e.error ? (
                      <div className="truncate text-[11px] text-rose-300/80">
                        {e.error}
                      </div>
                    ) : null}
                  </div>
                  <div className="col-span-2">
                    <Badge tone={e.status === "success" ? "success" : "error"}>
                      {e.status}
                    </Badge>
                  </div>
                  <div className="col-span-2 text-right tabular-nums text-slate-100">
                    {e.latencyMs}ms
                  </div>
                  <div className="col-span-3 text-right tabular-nums text-slate-300">
                    {typeof e.httpStatus === "number" ? e.httpStatus : "—"}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-8 px-2.5 text-xs font-semibold transition",
        active
          ? "bg-slate-800/70 text-slate-100"
          : "bg-transparent text-slate-300 hover:bg-slate-800/40",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

