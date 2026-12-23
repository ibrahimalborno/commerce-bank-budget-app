// Checks a budget sent by the app and keeps only the fields we know. That
// also means a full card number can never be stored: cards keep four digits.

const CATEGORIES = [
  "Rent",
  "Shopping",
  "Transport",
  "Food",
  "Utilities",
  "Entertainment",
];
const NETWORKS = ["Visa", "Mastercard", "Amex", "Discover"];
const COLORS = ["forest", "coral", "indigo", "plum", "graphite"];
const MAX_AMOUNT = 100_000_000;

class InvalidBudget extends Error {}

function check(ok, what) {
  if (!ok) throw new InvalidBudget(`Invalid ${what}`);
}

function text(value, max, what) {
  check(typeof value === "string" && value.trim() && value.length <= max, what);
  return value;
}

function amount(value, what) {
  check(Number.isFinite(value) && value >= 0 && value <= MAX_AMOUNT, what);
  return Math.round(value * 100) / 100;
}

function oneOf(value, options, what) {
  check(options.includes(value), what);
  return value;
}

function matching(value, pattern, what) {
  check(typeof value === "string" && pattern.test(value), what);
  return value;
}

function date(value, what) {
  matching(value, /^\d{4}-\d{2}-\d{2}$/, what);
  const parsed = new Date(`${value}T00:00:00Z`);
  check(
    !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === value,
    what
  );
  return value;
}

function list(value, max, what, clean) {
  check(Array.isArray(value) && value.length <= max, what);
  return value.map((item) => {
    check(item && typeof item === "object", what);
    return { id: text(item.id, 80, `${what} id`), ...clean(item) };
  });
}

function cleanBudget(data) {
  check(data && typeof data === "object", "budget");
  check(data.limits && typeof data.limits === "object", "limits");
  return {
    budgetLimit: amount(data.budgetLimit, "monthly budget"),
    limits: Object.fromEntries(
      CATEGORIES.map((c) => [c, amount(data.limits[c], `${c} limit`)])
    ),
    expenses: list(data.expenses, 20_000, "purchase", (e) => ({
      seller: text(e.seller, 100, "purchase seller"),
      price: amount(e.price, "purchase price"),
      category: oneOf(e.category, CATEGORIES, "purchase category"),
      date: date(e.date, "purchase date"),
      cardId: e.cardId == null ? null : text(e.cardId, 80, "purchase card"),
      ...(e.billId && { billId: text(e.billId, 80, "purchase bill") }),
    })),
    cards: list(data.cards, 50, "card", (c) => ({
      name: text(c.name, 20, "card name"),
      kind: oneOf(c.kind, ["Debit", "Credit"], "card type"),
      network: oneOf(c.network, NETWORKS, "card network"),
      last4: matching(c.last4, /^\d{4}$/, "card digits"),
      color: oneOf(c.color, COLORS, "card color"),
    })),
    bills: list(data.bills, 200, "bill", (b) => {
      check(
        Number.isInteger(b.dueDay) && b.dueDay >= 1 && b.dueDay <= 31,
        "bill due day"
      );
      return {
        name: text(b.name, 30, "bill name"),
        amount: amount(b.amount, "bill amount"),
        dueDay: b.dueDay,
        category: oneOf(b.category, CATEGORIES, "bill category"),
        since: matching(b.since, /^\d{4}-(0[1-9]|1[0-2])$/, "bill start"),
      };
    }),
    goals: list(data.goals, 200, "goal", (g) => ({
      name: text(g.name, 30, "goal name"),
      target: amount(g.target, "goal target"),
      saved: amount(g.saved, "goal savings"),
    })),
  };
}

module.exports = { cleanBudget, InvalidBudget };
