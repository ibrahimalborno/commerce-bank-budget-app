import { dayOf, today } from "../data/budget";
import { useBudget } from "./budgetContext";
import { dollars } from "./format";

const SOON = 5; // days

/** Things worth knowing now, following the switches in Settings. */
export function useAlerts(): string[] {
  const { prefs, bills, isPaid, byCategory, safe } = useBudget();
  const alerts: string[] = [];
  if (prefs.limitWarnings) {
    if (safe < 0) alerts.push(`You're ${dollars(-safe)} over budget.`);
    for (const c of byCategory) {
      if (c.amount > c.limit) {
        alerts.push(
          `${c.category} is ${dollars(c.amount - c.limit)} over its limit.`,
        );
      }
    }
  }
  if (prefs.billReminders) {
    for (const bill of bills) {
      const days = dayOf(bill.due) - dayOf(today);
      if (!isPaid(bill.id) && days <= SOON) {
        alerts.push(
          `${bill.name}, ${dollars(bill.amount)}, is due in ${days} days.`,
        );
      }
    }
  }
  return alerts;
}
