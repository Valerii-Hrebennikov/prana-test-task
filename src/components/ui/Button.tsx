import React from "react";

type Variant = "primary" | "ghost" | "danger";

const styles: Record<Variant, string> = {
  primary:
    "bg-sky-500/15 text-sky-100 border-sky-500/30 hover:bg-sky-500/25 hover:border-sky-500/45",
  ghost:
    "bg-transparent text-slate-200 border-slate-700 hover:bg-slate-800/70 hover:border-slate-600",
  danger:
    "bg-rose-500/15 text-rose-100 border-rose-500/30 hover:bg-rose-500/25 hover:border-rose-500/45",
};

export function Button({
  variant = "ghost",
  size = "sm",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: "sm" | "md";
}) {
  const sizeCls =
    size === "md" ? "h-9 px-3 text-sm" : "h-8 px-2.5 text-xs";
  return (
    <button
      {...props}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition",
        "focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:ring-offset-0",
        "disabled:opacity-50 disabled:pointer-events-none",
        sizeCls,
        styles[variant],
        props.className ?? "",
      ].join(" ")}
    />
  );
}

