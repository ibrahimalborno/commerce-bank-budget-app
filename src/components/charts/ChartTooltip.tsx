import type { TooltipProps } from "recharts";
import { money } from "../../lib/format";
import { sum } from "../../lib/summary";

interface Props extends TooltipProps<number, string> {
  title?: (label: string | number) => string;
}

export default function ChartTooltip({ active, payload, label, title }: Props) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border-line bg-surface text-ink rounded-xl border px-3 py-2 text-sm shadow-md">
      <p className="mb-1 flex justify-between gap-6 font-semibold">
        {title ? title(label) : label}
        {payload.length > 1 && (
          <span>{money(sum(payload.map((row) => row.value ?? 0)))}</span>
        )}
      </p>
      {payload.map((row) => (
        <p key={row.name} className="flex items-center gap-2">
          <span
            className="size-2.5 rounded-sm"
            style={{ background: row.color }}
          />
          {row.name}
          <span className="ml-auto pl-4 font-semibold tabular-nums">
            {money(row.value ?? 0)}
          </span>
        </p>
      ))}
    </div>
  );
}
