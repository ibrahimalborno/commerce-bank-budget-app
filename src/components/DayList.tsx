import type { Expense } from "../data/budget";
import { longDate, money, shortDate } from "../lib/format";
import CategoryIcon from "./CategoryIcon";

interface DayListProps {
  expenses: Expense[];
  /** Group under a heading for each day. The rows must be in date order. */
  grouped?: boolean;
}

function Row({ expense, showDate }: { expense: Expense; showDate: boolean }) {
  return (
    <li className="flex items-center gap-4 py-2.5">
      <CategoryIcon category={expense.category} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-lg leading-tight font-bold">
          {expense.seller}
        </p>
        <p className="text-stone text-sm">
          {expense.category}
          {showDate && `, ${shortDate(expense.date)}`}
        </p>
      </div>
      <p className="font-mono font-semibold">{money(expense.price)}</p>
    </li>
  );
}

export default function DayList({ expenses, grouped }: DayListProps) {
  if (!grouped) {
    return (
      <ul className="divide-paper-line divide-y">
        {expenses.map((e) => (
          <Row key={e.id} expense={e} showDate />
        ))}
      </ul>
    );
  }
  const days = [...new Set(expenses.map((e) => e.date))];
  return (
    <div className="space-y-6">
      {days.map((day) => (
        <section key={day}>
          <h3 className="border-ink border-b-2 pb-2 text-base tracking-normal">
            {longDate(day)}
          </h3>
          <ul className="divide-paper-line divide-y">
            {expenses
              .filter((e) => e.date === day)
              .map((e) => (
                <Row key={e.id} expense={e} showDate={false} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
