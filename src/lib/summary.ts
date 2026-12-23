import {
  type BudgetData,
  type CategoryTotals,
  categories,
  dayOf,
  daysInMonth,
  month,
  pastMonths,
  today,
} from "../data/budget";

/** Adds in cents so totals don't pick up floating point noise. */
export const sum = (values: number[]) =>
  values.reduce((cents, v) => cents + Math.round(v * 100), 0) / 100;

export function summarize(data: BudgetData) {
  const { expenses, budgetLimit, limits } = data;
  const totals = Object.fromEntries(
    categories.map((c) => [
      c,
      sum(expenses.filter((e) => e.category === c).map((e) => e.price)),
    ]),
  ) as CategoryTotals;
  const spent = sum(Object.values(totals));
  const previous = pastMonths[pastMonths.length - 1];

  const isPaid = (billId: string) => expenses.some((e) => e.billId === billId);
  const billsDue = sum(
    data.bills.filter((b) => !isPaid(b.id)).map((b) => b.amount),
  );
  const safe = sum([budgetLimit, -spent, -billsDue]);
  const daysLeft = daysInMonth - dayOf(today);

  return {
    spent,
    billsDue,
    /** Left once the bills still to come are paid. */
    safe,
    daysLeft,
    perDay: Math.max(0, safe) / daysLeft,
    isPaid,
    saved: sum(data.goals.map((g) => g.saved)),
    byCategory: categories.map((category) => ({
      category,
      amount: totals[category],
      limit: limits[category],
      previous: previous[category],
      share: spent ? totals[category] / spent : 0,
    })),
    previousSpent: sum(categories.map((c) => previous[c])),
    months: [...pastMonths, { month: month.slice(0, 3), ...totals }],
    runningTotal: Array.from({ length: dayOf(today) }, (_, i) => ({
      day: i + 1,
      total: sum(
        expenses.filter((e) => dayOf(e.date) <= i + 1).map((e) => e.price),
      ),
    })),
  };
}
