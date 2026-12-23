import { useState } from "react";
import { dollars, money, percent } from "../../lib/format";

export interface Slice {
  label: string;
  value: number;
  color: string;
}

const R = 100;
const HOLE = 62;

function point(turn: number, radius: number) {
  const angle = turn * 2 * Math.PI;
  return `${radius * Math.sin(angle)} ${-radius * Math.cos(angle)}`;
}

function ring(from: number, to: number) {
  // An arc can't start and end at the same point, so stop just short.
  const end = Math.min(to, from + 0.9999);
  const large = end - from > 0.5 ? 1 : 0;
  return `M${point(from, R)}A${R} ${R} 0 ${large} 1 ${point(end, R)}L${point(end, HOLE)}A${HOLE} ${HOLE} 0 ${large} 0 ${point(from, HOLE)}Z`;
}

/** Hover or tap a slice or its row to read it in the middle. */
export default function PieChart({ slices }: { slices: Slice[] }) {
  const [active, setActive] = useState<string | null>(null);
  const total = slices.reduce((t, s) => t + s.value, 0);
  const shown = slices.filter((s) => s.value > 0);
  const current = shown.find((s) => s.label === active);

  if (total === 0) {
    return (
      <p className="text-muted py-16 text-center">
        Add a purchase to see your chart.
      </p>
    );
  }

  return (
    <div className="@container my-auto">
      <div className="grid items-center gap-6 @lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div
          className="relative mx-auto w-full max-w-72"
          onMouseLeave={() => setActive(null)}
        >
          <svg viewBox="-106 -106 212 212" aria-hidden>
            {shown.map((s, i) => {
              const from =
                shown.slice(0, i).reduce((t, p) => t + p.value, 0) / total;
              return (
                <path
                  key={s.label}
                  d={ring(from, from + s.value / total)}
                  fill={s.color}
                  stroke="var(--color-surface)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  className="cursor-pointer transition-[opacity,transform]"
                  opacity={current && s !== current ? 0.35 : 1}
                  transform={s === current ? "scale(1.04)" : undefined}
                  onMouseEnter={() => setActive(s.label)}
                  onClick={() => setActive(s.label)}
                />
              );
            })}
          </svg>
          <p className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="text-3xl font-bold tracking-tight">
              {dollars(current?.value ?? total)}
            </span>
            <span className="text-muted mt-0.5 text-sm">
              {current
                ? `${current.label}, ${percent(current.value / total)}`
                : "spent"}
            </span>
          </p>
        </div>
        <ul onMouseLeave={() => setActive(null)}>
          {shown.map((s) => (
            <li key={s.label}>
              <button
                type="button"
                aria-pressed={s === current}
                onMouseEnter={() => setActive(s.label)}
                onFocus={() => setActive(s.label)}
                onClick={() => setActive(s.label)}
                className="aria-pressed:bg-soft flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left"
              >
                <span
                  className="size-3.5 shrink-0 rounded"
                  style={{ background: s.color }}
                />
                <span className="min-w-0 flex-1 truncate font-medium">
                  {s.label}
                </span>
                <span className="font-semibold tabular-nums">
                  {money(s.value)}
                </span>
                <span className="text-muted w-9 text-right text-sm tabular-nums">
                  {percent(s.value / total)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
