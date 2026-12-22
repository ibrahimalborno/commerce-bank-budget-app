import type { TooltipProps } from "recharts";
import { money } from "../../lib/format";

interface Props extends TooltipProps<number, string> {
  title?: (label: string | number) => string;
}

export default function ChartTooltip({ active, payload, label, title }: Props) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border-paper-line text-ink rounded-xl border bg-white px-3 py-2 text-sm shadow-md">
      <p className="mb-1 font-semibold">{title ? title(label) : label}</p>
      {payload.map((row) => (
        <p key={row.name} className="flex items-center gap-2">
          <span className="h-0.5 w-3.5" style={{ background: row.color }} />
          {row.name}
          <span className="ml-auto pl-4 font-semibold tabular-nums">
            {money(row.value ?? 0)}
          </span>
        </p>
      ))}
    </div>
  );
}
