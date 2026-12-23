import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useBudget } from "../lib/budgetContext";
import { monthLabel, monthOf, shiftMonth } from "../lib/dates";

/** Steps through the months, from the first purchase to now. */
export default function MonthPicker() {
  const { month, setMonth, expenses, isCurrent } = useBudget();
  const first = expenses.length ? monthOf(expenses[0].date) : month;
  return (
    <div className="bg-surface border-line flex items-center rounded-full border">
      <button
        type="button"
        className="icon-btn disabled:opacity-30"
        aria-label="Previous month"
        disabled={month <= first}
        onClick={() => setMonth(shiftMonth(month, -1))}
      >
        <LuChevronLeft size={20} aria-hidden />
      </button>
      <span
        aria-live="polite"
        className="min-w-34 text-center font-semibold whitespace-nowrap"
      >
        {monthLabel(month)}
      </span>
      <button
        type="button"
        className="icon-btn disabled:opacity-30"
        aria-label="Next month"
        disabled={isCurrent}
        onClick={() => setMonth(shiftMonth(month, 1))}
      >
        <LuChevronRight size={20} aria-hidden />
      </button>
    </div>
  );
}
