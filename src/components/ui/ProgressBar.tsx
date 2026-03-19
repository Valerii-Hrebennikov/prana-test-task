import React from "react";

export function ProgressBar({
  value,
  tone = "sky",
}: {
  value: number; // 0..100
  tone?: "sky" | "amber" | "emerald";
}) {
  const v = Math.max(0, Math.min(100, value));
  const grad =
    tone === "amber"
      ? "from-amber-500/70 via-amber-400/60 to-amber-300/40"
      : tone === "emerald"
        ? "from-emerald-500/70 via-emerald-400/60 to-emerald-300/40"
        : "from-sky-500/70 via-sky-400/60 to-sky-300/40";

  return (
    <div className="h-2 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-950/40">
      <div
        className={["h-full bg-gradient-to-r", grad].join(" ")}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

