import React from "react";
import { useLiveMetrics } from "../hooks/useLiveMetrics";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Panel } from "./ui/Panel";
import { ProgressBar } from "./ui/ProgressBar";
import { Sparkline } from "./ui/Sparkline";

export function LiveMetricsPanel() {
  const { isLive, setIsLive, metrics, series } = useLiveMetrics(5000, 24);

  return (
    <Panel
      title="Live Metrics"
      right={
        <div className="flex items-center gap-2">
          <Badge tone={isLive ? "live" : "warn"}>{isLive ? "Live" : "Paused"}</Badge>
          <Button variant="ghost" onClick={() => setIsLive((v) => !v)}>
            {isLive ? "Pause" : "Resume"}
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <MetricCard
          label="CPU"
          value={`${metrics.cpu}%`}
          bar={<ProgressBar value={metrics.cpu} tone="amber" />}
          chart={<Sparkline values={series.cpu} tone="amber" />}
        />
        <MetricCard
          label="Memory"
          value={`${metrics.memory}%`}
          bar={<ProgressBar value={metrics.memory} tone="sky" />}
          chart={<Sparkline values={series.memory} tone="sky" />}
        />
        <MetricCard
          label="Active Sessions"
          value={`${metrics.activeSessions}`}
          bar={
            <ProgressBar
              value={Math.min(
                100,
                Math.round(series.sessions[series.sessions.length - 1] ?? 0)
              )}
              tone="emerald"
            />
          }
          chart={<Sparkline values={series.sessions} tone="emerald" />}
        />
      </div>
    </Panel>
  );
}

function MetricCard({
  label,
  value,
  bar,
  chart,
}: {
  label: string;
  value: string;
  bar: React.ReactNode;
  chart: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/25 p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold tracking-wide text-slate-400">
            {label}
          </div>
          <div className="mt-1 text-lg font-semibold text-slate-100">{value}</div>
        </div>
        <div className="shrink-0">{chart}</div>
      </div>
      <div className="mt-3">{bar}</div>
    </div>
  );
}

