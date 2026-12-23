// The shapes the app works with. The backend checks the same rules in
// backends/Node.js backend/lib/cleanBudget.js.

export const categories = [
  "Rent",
  "Shopping",
  "Transport",
  "Food",
  "Utilities",
  "Entertainment",
] as const;
export type Category = (typeof categories)[number];
export type CategoryTotals = Record<Category, number>;

export const categoryColor = Object.fromEntries(
  categories.map((c, i) => [c, `var(--color-cat-${i + 1})`]),
) as Record<Category, string>;

export interface Expense {
  id: string;
  price: number;
  seller: string;
  category: Category;
  date: string; // YYYY-MM-DD
  cardId: string | null;
  /** Set when the purchase came from marking a bill as paid. */
  billId?: string;
}

export const networks = ["Visa", "Mastercard", "Amex", "Discover"] as const;
export const cardColors = {
  forest: "#0b4a33",
  coral: "#c2452a",
  indigo: "#3a3fae",
  plum: "#7a2f63",
  graphite: "#2b3038",
};

/** Only ever the last four digits. Never add a full card number here. */
export interface PayCard {
  id: string;
  name: string;
  kind: "Debit" | "Credit";
  network: (typeof networks)[number];
  last4: string;
  color: keyof typeof cardColors;
}

/** Repeats every month from `since` on. */
export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDay: number;
  category: Category;
  since: string; // YYYY-MM
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface BudgetData {
  budgetLimit: number;
  /** 0 means no limit. */
  limits: CategoryTotals;
  expenses: Expense[]; // Every month, in date order
  cards: PayCard[];
  bills: Bill[];
  goals: Goal[];
}

export const emptyBudget: BudgetData = {
  budgetLimit: 0,
  limits: {
    Rent: 0,
    Shopping: 0,
    Transport: 0,
    Food: 0,
    Utilities: 0,
    Entertainment: 0,
  },
  expenses: [],
  cards: [],
  bills: [],
  goals: [],
};

export const inDateOrder = (expenses: Expense[]) =>
  [...expenses].sort((a, b) => a.date.localeCompare(b.date));
