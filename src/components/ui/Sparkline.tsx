import React from "react";

function pointsFrom(values: number[], w: number, h: number, pad: number) {
  if (values.length === 0) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1e-6, max - min);

  const innerW = w - pad * 2;
  const innerH = h - pad * 2;

  return values
    .map((v, i) => {
      const x = pad + (innerW * i) / Math.max(1, values.length - 1);
      const y = pad + innerH * (1 - (v - min) / span);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

export function Sparkline({
  values,
  tone = "sky",
  width = 160,
  height = 44,
}: {
  values: number[];
  tone?: "sky" | "amber" | "emerald";
  width?: number;
  height?: number;
}) {
  const stroke =
    tone === "amber" ? "#fbbf24" : tone === "emerald" ? "#34d399" : "#38bdf8";
  const fill =
    tone === "amber"
      ? "rgba(251,191,36,0.18)"
      : tone === "emerald"
        ? "rgba(52,211,153,0.16)"
        : "rgba(56,189,248,0.16)";

  const pts = pointsFrom(values, width, height, 4);
  const area = pts
    ? `M ${pts} L ${width - 4} ${height - 4} L 4 ${height - 4} Z`
    : "";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="block"
      role="img"
      aria-label="sparkline"
    >
      <rect
        x="0"
        y="0"
        width={width}
        height={height}
        rx="8"
        fill="rgba(2,6,23,0.35)"
        stroke="rgba(51,65,85,0.9)"
      />
      {area ? <path d={area} fill={fill} /> : null}
      {pts ? (
        <polyline
          points={pts}
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ) : null}
    </svg>
  );
}

