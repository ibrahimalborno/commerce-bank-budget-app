// Sample budget data. The backend has no expense or budget routes yet, so every
// screen reads from here. All totals are derived from these rows.

export type Category =
  | "Rent"
  | "Shopping"
  | "Transport"
  | "Food"
  | "Utilities"
  | "Entertainment";

export interface Expense {
  id: number;
  price: number;
  seller: string;
  category: Category;
  date: string; // YYYY-MM-DD
}

export const month = "June";
export const previousMonth = "May";
export const year = 2024;
export const budgetLimit = 5000;
export const savedSoFar = 2500;

export const expenses: Expense[] = [
  {
    id: 1,
    price: 800,
    seller: "Apartment rent",
    category: "Rent",
    date: "2024-06-01",
  },
  {
    id: 2,
    price: 45.99,
    seller: "Amazon",
    category: "Shopping",
    date: "2024-06-01",
  },
  {
    id: 3,
    price: 12.5,
    seller: "Starbucks",
    category: "Food",
    date: "2024-06-03",
  },
  {
    id: 4,
    price: 310,
    seller: "Car payment",
    category: "Transport",
    date: "2024-06-04",
  },
  {
    id: 5,
    price: 120,
    seller: "Best Buy",
    category: "Shopping",
    date: "2024-06-05",
  },
  {
    id: 6,
    price: 8.75,
    seller: "Walmart",
    category: "Food",
    date: "2024-06-07",
  },
  {
    id: 7,
    price: 96.4,
    seller: "City Electric",
    category: "Utilities",
    date: "2024-06-10",
  },
  {
    id: 8,
    price: 84.2,
    seller: "Corner Market",
    category: "Food",
    date: "2024-06-11",
  },
  {
    id: 9,
    price: 15.99,
    seller: "Streaming plan",
    category: "Entertainment",
    date: "2024-06-12",
  },
  {
    id: 10,
    price: 53.6,
    seller: "Water bill",
    category: "Utilities",
    date: "2024-06-13",
  },
  {
    id: 11,
    price: 48.2,
    seller: "Gas station",
    category: "Transport",
    date: "2024-06-14",
  },
  {
    id: 12,
    price: 380.81,
    seller: "Laptop repair",
    category: "Shopping",
    date: "2024-06-17",
  },
  {
    id: 13,
    price: 28.5,
    seller: "Movie theater",
    category: "Entertainment",
    date: "2024-06-18",
  },
  {
    id: 14,
    price: 62.35,
    seller: "Walmart",
    category: "Food",
    date: "2024-06-19",
  },
  {
    id: 15,
    price: 45,
    seller: "Campus parking",
    category: "Transport",
    date: "2024-06-20",
  },
  {
    id: 16,
    price: 32.2,
    seller: "Thai Kitchen",
    category: "Food",
    date: "2024-06-21",
  },
  {
    id: 17,
    price: 55.51,
    seller: "Concert tickets",
    category: "Entertainment",
    date: "2024-06-22",
  },
];

export const categories: Category[] = [
  "Rent",
  "Shopping",
  "Transport",
  "Food",
  "Utilities",
  "Entertainment",
];

type CategoryTotals = Record<Category, number>;

function sum(rows: Expense[]): number {
  // Add in cents so totals don't pick up floating point noise.
  return (
    rows.reduce((cents, row) => cents + Math.round(row.price * 100), 0) / 100
  );
}

const juneTotals = Object.fromEntries(
  categories.map((c) => [c, sum(expenses.filter((e) => e.category === c))]),
) as CategoryTotals;

export const monthlyTotals: ({ month: string } & CategoryTotals)[] = [
  {
    month: "Jan",
    Rent: 800,
    Shopping: 210,
    Transport: 390,
    Food: 265,
    Utilities: 198,
    Entertainment: 80,
  },
  {
    month: "Feb",
    Rent: 800,
    Shopping: 180,
    Transport: 375,
    Food: 248,
    Utilities: 205,
    Entertainment: 120,
  },
  {
    month: "Mar",
    Rent: 800,
    Shopping: 320,
    Transport: 410,
    Food: 231,
    Utilities: 172,
    Entertainment: 95,
  },
  {
    month: "Apr",
    Rent: 800,
    Shopping: 265,
    Transport: 398,
    Food: 244,
    Utilities: 151,
    Entertainment: 140,
  },
  {
    month: "May",
    Rent: 800,
    Shopping: 312,
    Transport: 415,
    Food: 236,
    Utilities: 142,
    Entertainment: 130,
  },
  { month: "Jun", ...juneTotals },
];

export const spent = sum(expenses);
export const remaining = budgetLimit - spent;

const may = monthlyTotals[4];

export const byCategory = categories
  .map((category) => ({
    category,
    amount: juneTotals[category],
    previous: may[category],
    share: juneTotals[category] / spent,
  }))
  .sort((a, b) => b.amount - a.amount);

export const previousSpent = categories.reduce((t, c) => t + may[c], 0);

/** Running total for each day up to the last recorded expense. */
export const runningTotal = Array.from(
  { length: Number(expenses[expenses.length - 1].date.slice(-2)) },
  (_, i) => ({
    day: i + 1,
    total: sum(expenses.filter((e) => Number(e.date.slice(-2)) <= i + 1)),
  }),
);

/** Days of the month still to come after the last recorded expense. */
export const daysLeft = 30 - runningTotal.length;

/** Purchases to try out against the budget. */
export const splurges = [
  { id: "trip", label: "Weekend trip", price: 600 },
  { id: "laptop", label: "New laptop", price: 1200 },
  { id: "sofa", label: "Sofa", price: 1500 },
];
