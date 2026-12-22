export type BudgetStatus = "good" | "medium" | "bad";

export const MEDIUM_FROM = 0.5;
export const BAD_FROM = 0.85;

export function getBudgetStatus(spent: number, limit: number): BudgetStatus {
  const ratio = spent / limit;
  if (ratio <= MEDIUM_FROM) return "good";
  if (ratio <= BAD_FROM) return "medium";
  return "bad";
}
