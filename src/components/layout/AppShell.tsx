import React from "react";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-6">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight text-slate-50">
                Cache Inspector Dashboard
              </h1>
            </div>
          </div>
        </header>
        <main className="flex flex-col gap-4 lg:grid-cols-12">{children}</main>
      </div>
    </div>
  );
}

