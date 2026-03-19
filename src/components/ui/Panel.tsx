import React from "react";

export function Panel({
  title,
  right,
  children,
}: {
  title: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/60 shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_18px_40px_rgba(0,0,0,0.35)]">
      <header className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold tracking-wide text-slate-100">
            {title}
          </h2>
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </header>
      <div className="px-4 py-4">{children}</div>
    </section>
  );
}

