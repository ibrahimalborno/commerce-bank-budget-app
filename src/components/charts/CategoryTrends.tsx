import { categoryColor } from "../../data/budget";
import { useBudget } from "../../lib/budgetContext";
import { monthName, shiftMonth } from "../../lib/dates";
import { dollars } from "../../lib/format";

function changeText(amount: number, previous: number, before: string) {
  const diff = Math.round(amount - previous);
  if (diff === 0) return `Same as ${before}`;
  return `${dollars(Math.abs(diff))} ${diff > 0 ? "more" : "less"} than ${before}`;
}

/** Six months of each category, all on the same scale. */
export default function CategoryTrends() {
  const { byCategory, month, months } = useBudget();
  const before = monthName(shiftMonth(month, -1));
  const max = Math.max(
    1,
    ...months.flatMap((m) => byCategory.map((c) => m[c.category])),
  );
  return (
    <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {byCategory.map((c) => (
        <li key={c.category}>
          <h3 className="text-base">{c.category}</h3>
          <p className="mt-1 text-2xl font-bold tracking-tight">
            {dollars(c.amount)}
          </p>
          <p className="text-muted text-sm">
            {changeText(c.amount, c.previous, before)}
          </p>
          <ol className="border-edge mt-3 flex h-24 items-end gap-2 border-b">
            {months.map((m, i) => (
              <li
                key={m.month}
                tabIndex={0}
                aria-label={`${m.month} ${dollars(m[c.category])}`}
                className="group relative flex h-full flex-1 items-end justify-center"
              >
                <span
                  className={`w-full max-w-6 rounded-t ${i === months.length - 1 ? "" : "opacity-40 group-hover:opacity-70"}`}
                  style={{
                    height: `${(m[c.category] / max) * 100}%`,
                    background: categoryColor[c.category],
                  }}
                />
                <span className="bg-ink text-surface pointer-events-none absolute bottom-1 z-10 hidden rounded-md px-2 py-1 text-xs whitespace-nowrap group-hover:block group-focus:block">
                  {m.month} {dollars(m[c.category])}
                </span>
              </li>
            ))}
          </ol>
          <p
            aria-hidden
            className="text-muted mt-1.5 flex justify-between text-xs"
          >
            <span>{months[0].month}</span>
            <span>{months[months.length - 1].month}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
