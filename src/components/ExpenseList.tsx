import type { Expense } from "../data/budget";
import { money, shortDate } from "../lib/format";
import CategoryIcon from "./CategoryIcon";

export default function ExpenseList({ expenses }: { expenses: Expense[] }) {
  return (
    <ul className="divide-line divide-y">
      {expenses.map((e) => (
        <li key={e.id} className="flex items-center gap-3 py-3">
          <CategoryIcon category={e.category} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{e.seller}</p>
            <p className="text-body text-sm">
              {e.category}, {shortDate(e.date)}
            </p>
          </div>
          <p className="font-semibold tabular-nums">{money(e.price)}</p>
        </li>
      ))}
    </ul>
  );
}
