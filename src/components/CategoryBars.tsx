import { byCategory } from "../data/budget";
import { money, percent } from "../lib/format";

/** This month's spending by category, largest first. */
export default function CategoryBars() {
  const max = byCategory[0].amount;
  return (
    <ul className="space-y-4">
      {byCategory.map(({ category, amount, share }) => (
        <li key={category}>
          <p className="mb-1.5 flex justify-between gap-3">
            <span className="font-semibold">{category}</span>
            <span className="tabular-nums">
              {money(amount)}{" "}
              <span className="text-body inline-block w-10 text-right">
                {percent(share)}
              </span>
            </span>
          </p>
          <div className="bg-ground h-3 rounded-r">
            <div
              className="bg-series-1 h-full rounded-r"
              style={{ width: `${(amount / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
