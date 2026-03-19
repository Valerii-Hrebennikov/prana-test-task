import React from "react";

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "success" | "error" | "warn" | "live";
  children: React.ReactNode;
}) {
  const toneCls =
    tone === "success"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
      : tone === "error"
        ? "border-rose-500/30 bg-rose-500/10 text-rose-200"
        : tone === "warn"
          ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
          : tone === "live"
            ? "border-sky-500/30 bg-sky-500/10 text-sky-200"
            : "border-slate-700 bg-slate-800/60 text-slate-200";

  return (
    <span
      className={[
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide",
        toneCls,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

