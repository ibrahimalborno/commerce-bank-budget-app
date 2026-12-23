// Sample data and the shapes it uses. The backend has no budget routes yet, so
// the app starts from these rows and keeps changes in the browser. Totals are
// worked out in src/lib/summary.ts.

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

export interface Bill {
  id: string;
  name: string;
  amount: number;
  due: string;
  category: Category;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface BudgetData {
  budgetLimit: number;
  limits: CategoryTotals;
  expenses: Expense[];
  cards: PayCard[];
  bills: Bill[];
  goals: Goal[];
}

// The sample month. "Today" is fixed so the sample always tells the same story.
export const month = "December";
export const previousMonth = "November";
export const today = "2026-12-22";
export const daysInMonth = 31;
export const dayOf = (isoDate: string) => Number(isoDate.slice(-2));
export const isoDay = (day: number) =>
  `${today.slice(0, 8)}${String(day).padStart(2, "0")}`;

const buy = (
  day: number,
  seller: string,
  price: number,
  category: Category,
  cardId: string | null,
): Expense => ({
  id: `sample-${day}-${seller}`,
  date: isoDay(day),
  seller,
  price,
  category,
  cardId,
});

export const sample: BudgetData = {
  budgetLimit: 5000,
  limits: {
    Rent: 800,
    Shopping: 500,
    Transport: 450,
    Food: 400,
    Utilities: 300,
    Entertainment: 150,
  },
  cards: [
    {
      id: "everyday",
      name: "Everyday",
      kind: "Debit",
      network: "Visa",
      last4: "4821",
      color: "forest",
    },
    {
      id: "rewards",
      name: "Rewards",
      kind: "Credit",
      network: "Mastercard",
      last4: "0937",
      color: "coral",
    },
    {
      id: "student",
      name: "Student",
      kind: "Credit",
      network: "Discover",
      last4: "6610",
      color: "indigo",
    },
  ],
  expenses: [
    buy(1, "Apartment rent", 800, "Rent", "everyday"),
    buy(1, "Amazon", 45.99, "Shopping", "rewards"),
    buy(3, "Starbucks", 12.5, "Food", "student"),
    buy(4, "Car payment", 310, "Transport", "everyday"),
    buy(5, "Best Buy", 120, "Shopping", "rewards"),
    buy(7, "Walmart", 8.75, "Food", "everyday"),
    buy(10, "City Electric", 96.4, "Utilities", "everyday"),
    buy(11, "Corner Market", 84.2, "Food", "student"),
    buy(12, "Streaming plan", 15.99, "Entertainment", "student"),
    buy(13, "Water bill", 53.6, "Utilities", "everyday"),
    buy(14, "Gas station", 48.2, "Transport", "rewards"),
    buy(17, "Laptop repair", 380.81, "Shopping", "rewards"),
    buy(18, "Movie theater", 28.5, "Entertainment", "student"),
    buy(19, "Walmart", 62.35, "Food", "everyday"),
    buy(20, "Campus parking", 45, "Transport", null),
    buy(21, "Thai Kitchen", 32.2, "Food", "student"),
    buy(22, "Concert tickets", 55.51, "Entertainment", "rewards"),
  ],
  bills: [
    {
      id: "phone",
      name: "Phone plan",
      amount: 55,
      due: isoDay(24),
      category: "Utilities",
    },
    {
      id: "internet",
      name: "Internet",
      amount: 60,
      due: isoDay(27),
      category: "Utilities",
    },
    {
      id: "gym",
      name: "Gym",
      amount: 35,
      due: isoDay(28),
      category: "Entertainment",
    },
    {
      id: "insurance",
      name: "Car insurance",
      amount: 118,
      due: isoDay(30),
      category: "Transport",
    },
  ],
  goals: [
    { id: "emergency", name: "Emergency fund", target: 3000, saved: 1500 },
    { id: "trip", name: "Spring trip", target: 1200, saved: 640 },
    { id: "laptop", name: "New laptop", target: 900, saved: 360 },
  ],
};

const past = (
  name: string,
  shopping: number,
  transport: number,
  food: number,
  utilities: number,
  entertainment: number,
) => ({
  month: name,
  Rent: 800,
  Shopping: shopping,
  Transport: transport,
  Food: food,
  Utilities: utilities,
  Entertainment: entertainment,
});

export const pastMonths: ({ month: string } & CategoryTotals)[] = [
  past("Jul", 210, 390, 265, 198, 80),
  past("Aug", 180, 375, 248, 205, 120),
  past("Sep", 320, 410, 231, 172, 95),
  past("Oct", 265, 398, 244, 151, 140),
  past("Nov", 312, 415, 236, 142, 130),
];
