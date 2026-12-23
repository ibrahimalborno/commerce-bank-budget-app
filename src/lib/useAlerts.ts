import { useBudget } from "./budgetContext";
import { dayOf, monthOf } from "./dates";
import { dollars, shortDate } from "./format";
import { summarize } from "./summary";

const SOON = 5; // days

/** Things worth knowing about this month, following Settings. */
export function useAlerts(): string[] {
  const budget = useBudget();
  const { prefs, today } = budget;
  const { monthBills, byCategory, safe } = budget.isCurrent
    ? budget
    : summarize(budget, monthOf(today), today);
  const alerts: string[] = [];
  if (prefs.limitWarnings) {
    if (budget.budgetLimit && safe < 0)
      alerts.push(`You're ${dollars(-safe)} over budget.`);
    for (const c of byCategory) {
      if (c.limit && c.amount > c.limit) {
        alerts.push(
          `${c.category} is ${dollars(c.amount - c.limit)} over its limit.`,
        );
      }
    }
  }
  if (prefs.billReminders) {
    for (const bill of monthBills) {
      const days = dayOf(bill.due) - dayOf(today);
      if (!bill.paid && days <= SOON) {
        alerts.push(
          `${bill.name}, ${dollars(bill.amount)}, ${
            days < 0
              ? `was due ${shortDate(bill.due)}`
              : days === 0
                ? "is due today"
                : `is due in ${days} ${days === 1 ? "day" : "days"}`
          }.`,
        );
      }
    }
  }
  return alerts;
}
