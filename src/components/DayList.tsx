import { LuTrash2 } from "react-icons/lu";
import type { Expense } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { longDate, money, shortDate } from "../lib/format";
import CategoryIcon from "./CategoryIcon";

interface DayListProps {
  expenses: Expense[];
  /** Group under a heading for each day. The rows must be in date order. */
  grouped?: boolean;
  onRemove?: (expense: Expense) => void;
}

export default function DayList({ expenses, grouped, onRemove }: DayListProps) {
  const { cards } = useBudget();

  const list = (rows: Expense[]) => (
    <ul className="divide-line divide-y">
      {rows.map((e) => {
        const card = cards.find((c) => c.id === e.cardId);
        return (
          <li key={e.id} className="flex items-center gap-3 py-2.5">
            <CategoryIcon category={e.category} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{e.seller}</p>
              <p className="text-muted truncate text-sm">
                {grouped ? e.category : shortDate(e.date)}
                {card && `, ${card.name} ${card.last4}`}
              </p>
            </div>
            <p className="font-semibold tabular-nums">{money(e.price)}</p>
            {onRemove && (
              <button
                type="button"
                className="icon-btn text-muted -mr-2"
                aria-label={`Remove ${e.seller}, ${money(e.price)}`}
                onClick={() => onRemove(e)}
              >
                <LuTrash2 size={18} aria-hidden />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (!grouped) return list(expenses);
  const days = [...new Set(expenses.map((e) => e.date))];
  return (
    <div className="space-y-6">
      {days.map((day) => (
        <section key={day}>
          <h3 className="text-muted border-line border-b pb-2 text-sm tracking-normal">
            {longDate(day)}
          </h3>
          {list(expenses.filter((e) => e.date === day))}
        </section>
      ))}
    </div>
  );
}
