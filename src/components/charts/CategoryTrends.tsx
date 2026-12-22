import { byCategory, monthlyTotals, previousMonth } from "../../data/budget";
import { dollars } from "../../lib/format";

const max = Math.max(
  ...monthlyTotals.flatMap((m) => byCategory.map((c) => m[c.category])),
);

function changeText(amount: number, previous: number) {
  const diff = Math.round(amount - previous);
  if (diff === 0) return `Same as ${previousMonth}`;
  return `${dollars(Math.abs(diff))} ${diff > 0 ? "more" : "less"} than ${previousMonth}`;
}

/** Six months of each category, all on the same scale. */
export default function CategoryTrends() {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {byCategory.map((c) => (
        <li key={c.category}>
          <h3 className="text-xl">{c.category}</h3>
          <p className="mt-2 text-4xl font-extrabold tracking-[-0.05em]">
            {dollars(c.amount)}
          </p>
          <p className="text-stone mt-1">{changeText(c.amount, c.previous)}</p>
          <ol className="border-ink mt-4 flex h-28 items-end gap-2 border-b-2">
            {monthlyTotals.map((m, i) => {
              const current = i === monthlyTotals.length - 1;
              return (
                <li
                  key={m.month}
                  tabIndex={0}
                  aria-label={`${m.month} ${dollars(m[c.category])}`}
                  className="group relative flex h-full flex-1 items-end justify-center"
                >
                  <span
                    className={`w-full max-w-6 rounded-t ${current ? "bg-signal-deep" : "bg-[#c9c1d6] group-hover:bg-[#a89dbb]"}`}
                    style={{ height: `${(m[c.category] / max) * 100}%` }}
                  />
                  <span className="bg-ink pointer-events-none absolute bottom-1 z-10 hidden rounded-md px-2 py-1 font-mono text-xs whitespace-nowrap text-white group-hover:block group-focus:block">
                    {m.month} {dollars(m[c.category])}
                  </span>
                </li>
              );
            })}
          </ol>
          <p
            aria-hidden
            className="text-stone mt-1.5 flex justify-between font-mono text-xs"
          >
            <span>{monthlyTotals[0].month}</span>
            <span>{monthlyTotals[monthlyTotals.length - 1].month}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
