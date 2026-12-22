import { byCategory, month, previousMonth } from "../../data/budget";
import { dollars } from "../../lib/format";

const max = Math.max(...byCategory.flatMap((c) => [c.amount, c.previous]));

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-3 rounded-r"
        style={{ width: `${(value / max) * 78}%`, background: color }}
      />
      <span className="text-sm tabular-nums">{dollars(value)}</span>
    </div>
  );
}

/** Each category this month next to last month. */
export default function MonthCompare() {
  return (
    <div>
      <ul className="mb-4 flex gap-5 text-sm">
        <li className="flex items-center gap-2">
          <span className="bg-series-1 size-3 rounded-sm" />
          {month}
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-[#b9b6ab]" />
          {previousMonth}
        </li>
      </ul>
      <ul className="space-y-3">
        {byCategory.map((c) => (
          <li
            key={c.category}
            className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-2"
          >
            <span className="text-sm font-semibold">{c.category}</span>
            <div className="space-y-0.5">
              <Bar value={c.amount} color="var(--color-series-1)" />
              <Bar value={c.previous} color="#b9b6ab" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
