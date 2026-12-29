// Made-up data for the demo and the front page. It always ends today, so the
// demo looks current whenever it's opened.
import { dateIn, dayOf, monthOf, shiftMonth } from "../lib/dates";
import type { BudgetData, Category, Expense, PayCard } from "./budget";

type Row = [
  day: number,
  seller: string,
  price: number,
  category: Category,
  cardId: string | null,
];

const latest: Row[] = [
  [1, "Apartment rent", 800, "Rent", "everyday"],
  [1, "Amazon", 45.99, "Shopping", "rewards"],
  [3, "Starbucks", 12.5, "Food", "student"],
  [4, "Car payment", 310, "Transport", "everyday"],
  [5, "Best Buy", 120, "Shopping", "rewards"],
  [7, "Walmart", 8.75, "Food", "everyday"],
  [10, "City Electric", 96.4, "Utilities", "everyday"],
  [11, "Corner Market", 84.2, "Food", "student"],
  [12, "Streaming plan", 15.99, "Entertainment", "student"],
  [13, "Water bill", 53.6, "Utilities", "everyday"],
  [14, "Gas station", 48.2, "Transport", "rewards"],
  [17, "Laptop repair", 380.81, "Shopping", "rewards"],
  [18, "Movie theater", 28.5, "Entertainment", "student"],
  [19, "Walmart", 62.35, "Food", "everyday"],
  [20, "Campus parking", 45, "Transport", null],
  [21, "Thai Kitchen", 32.2, "Food", "student"],
  [22, "Concert tickets", 55.51, "Entertainment", "rewards"],
];

/** Shopping, gas, groceries, electricity and going out, newest month first. */
const earlier: [string, number, number, number, number, string, number][] = [
  ["Winter coat", 146, 60, 98.2, 88.4, "Bowling", 58],
  ["Desk chair", 99, 43, 106.2, 97.6, "Comedy night", 68],
  ["Running shoes", 154, 55, 93.2, 118.4, "Mini golf", 23],
  ["Headphones", 60, 20, 110.4, 151.2, "Aquarium", 48],
  ["Beach towels", 44, 35, 127.3, 144.8, "Arcade", 20],
];

const cards: PayCard[] = [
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
];

const toExpenses = (month: string, rows: Row[]): Expense[] =>
  rows.map(([day, seller, price, category, cardId]) => ({
    id: `sample-${month}-${day}-${seller}`,
    date: dateIn(month, day),
    seller,
    price,
    category,
    cardId,
  }));

function earlierRows(index: number): Row[] {
  const [item, price, gas, groceries, power, outing, ticket] = earlier[index];
  return latest.map((row): Row => {
    const [day, seller, , category, cardId] = row;
    switch (seller) {
      case "Laptop repair":
        return [day, item, price, category, cardId];
      case "Gas station":
        return [day, seller, gas, category, cardId];
      case "Corner Market":
        return [day, seller, groceries, category, cardId];
      case "City Electric":
        return [day, seller, power, category, cardId];
      case "Concert tickets":
        return [day, outing, ticket, category, cardId];
      default:
        return row;
    }
  });
}

/** One whole sample month, for the front page to play. */
export const wholeMonth = (month: string) => ({
  budgetLimit: 5000,
  cards,
  expenses: toExpenses(month, latest),
});

export function makeSample(today: string): BudgetData {
  const month = monthOf(today);
  const bills = [
    // The insurance is due on the last day, so there is always a bill
    // left for visitors to tick off.
    { id: "phone", name: "Phone plan", amount: 55, dueDay: 24 },
    { id: "internet", name: "Internet", amount: 60, dueDay: 27 },
    { id: "insurance", name: "Car insurance", amount: 118, dueDay: 31 },
  ].map((bill) => ({
    ...bill,
    category: (bill.id === "insurance" ? "Transport" : "Utilities") as Category,
    since: month,
  }));
  const paid = bills.filter((b) => b.dueDay < dayOf(today));

  return {
    budgetLimit: 5000,
    limits: {
      Rent: 800,
      Shopping: 500,
      Transport: 550,
      Food: 400,
      Utilities: 300,
      Entertainment: 150,
    },
    cards,
    expenses: [
      ...earlier
        .map((_, i) => toExpenses(shiftMonth(month, -1 - i), earlierRows(i)))
        .reverse()
        .flat(),
      ...toExpenses(
        month,
        latest.filter(([day]) => day <= dayOf(today)),
      ),
      ...paid.map((b) => ({
        id: `sample-${month}-${b.id}`,
        seller: b.name,
        price: b.amount,
        category: b.category,
        date: dateIn(month, b.dueDay),
        cardId: "everyday",
        billId: b.id,
      })),
    ],
    bills,
    goals: [
      { id: "emergency", name: "Emergency fund", target: 3000, saved: 1500 },
      { id: "trip", name: "Spring trip", target: 1200, saved: 640 },
      { id: "laptop", name: "New laptop", target: 900, saved: 360 },
    ],
  };
}
