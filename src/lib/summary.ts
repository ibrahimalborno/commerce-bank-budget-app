import {
  type BudgetData,
  type CategoryTotals,
  type Expense,
  categories,
} from "../data/budget";
import {
  dateIn,
  dayOf,
  daysIn,
  monthOf,
  monthShort,
  shiftMonth,
} from "./dates";

/** Adds in cents so totals don't pick up floating point noise. */
export const sum = (values: number[]) =>
  values.reduce((cents, v) => cents + Math.round(v * 100), 0) / 100;

const totalsOf = (expenses: Expense[]) =>
  Object.fromEntries(
    categories.map((c) => [
      c,
      sum(expenses.filter((e) => e.category === c).map((e) => e.price)),
    ]),
  ) as CategoryTotals;

/** Everything the screens show about one month. */
export function summarize(data: BudgetData, month: string, today: string) {
  const isCurrent = month === monthOf(today);
  const within = (m: string) =>
    data.expenses.filter((e) => monthOf(e.date) === m);
  const monthExpenses = within(month);

  const months = Array.from({ length: 6 }, (_, i) => {
    const m = shiftMonth(month, i - 5);
    return { month: monthShort(m), ...totalsOf(within(m)) };
  });
  const totals = months[5];
  const previous = months[4];
  const spent = sum(categories.map((c) => totals[c]));

  const bills = data.bills
    .filter((b) => b.since <= month)
    .map((b) => ({
      ...b,
      due: dateIn(month, b.dueDay),
      paid: monthExpenses.some((e) => e.billId === b.id),
    }))
    .sort((a, b) => a.due.localeCompare(b.due));
  // Once a month is over, only what was actually spent counts.
  const billsDue = isCurrent
    ? sum(bills.filter((b) => !b.paid).map((b) => b.amount))
    : 0;
  const safe = sum([data.budgetLimit, -spent, -billsDue]);
  const lastDay = isCurrent ? dayOf(today) : daysIn(month);
  const daysLeft = isCurrent ? daysIn(month) - lastDay + 1 : 0; // With today

  return {
    isCurrent,
    monthExpenses,
    monthBills: bills,
    spent,
    billsDue,
    /** Left once the bills still to come are paid. */
    safe,
    daysLeft,
    perDay: daysLeft ? Math.max(0, safe) / daysLeft : 0,
    saved: sum(data.goals.map((g) => g.saved)),
    byCategory: categories.map((category) => ({
      category,
      amount: totals[category],
      limit: data.limits[category],
      previous: previous[category],
      share: spent ? totals[category] / spent : 0,
    })),
    previousSpent: sum(categories.map((c) => previous[c])),
    months,
    runningTotal: Array.from({ length: lastDay }, (_, i) => ({
      day: i + 1,
      total: sum(
        monthExpenses.filter((e) => dayOf(e.date) <= i + 1).map((e) => e.price),
      ),
    })),
  };
}
