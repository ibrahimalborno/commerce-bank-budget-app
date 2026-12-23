import type { Category, Expense } from "../data/budget";

/** Splits CSV text into rows, allowing for quotes, commas and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const endCell = () => {
    row.push(cell.trim());
    cell = "";
  };
  const endRow = () => {
    endCell();
    if (row.some(Boolean)) rows.push(row);
    row = [];
  };
  const input = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (input[i + 1] === '"') cell += input[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") endCell();
    else if (c === "\n") endRow();
    else if (c !== "\r") cell += c;
  }
  endRow();
  return rows;
}

/** Column positions in the file. -1 means the file doesn't have one. */
export interface Columns {
  date: number;
  seller: number;
  amount: number;
  category: number;
}

const names: Record<keyof Columns, RegExp[]> = {
  date: [/^(transaction|trans\.?|purchase) date$/i, /^date$/i, /date/i],
  seller: [
    /^(description|merchant|payee|name)$/i,
    /descr|merchant|payee|name/i,
  ],
  amount: [/^(amount|debit)$/i, /amount|debit|withdraw/i],
  category: [/^category$/i],
};

/** Finds the header row, since some banks put account details above it. */
export function findTable(rows: string[][]) {
  for (const [i, row] of rows.slice(0, 20).entries()) {
    const find = (patterns: RegExp[]) => {
      for (const p of patterns) {
        const at = row.findIndex((cell) => p.test(cell));
        if (at >= 0) return at;
      }
      return -1;
    };
    const columns: Columns = {
      date: find(names.date),
      seller: find(names.seller),
      amount: find(names.amount),
      category: find(names.category),
    };
    if (columns.date >= 0 && columns.amount >= 0) {
      return { header: row, rows: rows.slice(i + 1), columns };
    }
  }
  return null;
}

export function parseAmount(text: string): number | null {
  const digits = text.replace(/[$,\s()+-]/g, "");
  if (!/^\d*\.?\d+$/.test(digits)) return null;
  const negative = /^\s*\(.*\)\s*$|-/.test(text);
  return Number(digits) * (negative ? -1 : 1);
}

/** Reads 2026-12-05, 12/5/2026 and 12/5/26. Other orders aren't guessed. */
export function parseDate(text: string): string | null {
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(text);
  const us = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4}|\d{2})\b/.exec(text);
  if (!iso && !us) return null;
  const [y, m, d] = iso
    ? [iso[1], iso[2], iso[3]].map(Number)
    : [us![3], us![1], us![2]].map(Number);
  const year = y < 100 ? 2000 + y : y;
  const date = new Date(year, m - 1, d);
  if (date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return [year, m, d].map((n) => String(n).padStart(2, "0")).join("-");
}

const hints: [Category, RegExp][] = [
  ["Rent", /\brent\b|apartment|property m|mortgage|landlord/i],
  [
    "Utilities",
    /electric|energy|water|internet|comcast|xfinity|spectrum|verizon|t-?mobile|at&t|utilit|phone|bills?\b/i,
  ],
  [
    "Transport",
    /\bgas\b|fuel|shell|exxon|chevron|quiktrip|\bqt\b|uber(?! *eats)|lyft|parking|transit|metro|airline|\bauto|car payment|travel/i,
  ],
  [
    "Food",
    /food|grocer|market|restaurant|cafe|coffee|starbucks|pizza|kitchen|grill|mcdonald|chipotle|taco|burger|doordash|uber *eats|dining|hy-?vee|aldi|kroger|trader joe|walmart|wal-mart|price chopper/i,
  ],
  [
    "Entertainment",
    /netflix|spotify|hulu|disney|cinema|movie|theat|concert|ticket|steam|playstation|xbox|entertainment/i,
  ],
];

/** Uses what this seller was filed under before, then well-known words. */
export function guessCategory(
  seller: string,
  bankCategory: string,
  past: Expense[],
): Category {
  const same = past
    .filter((e) => e.seller.toLowerCase() === seller.toLowerCase())
    .pop();
  if (same) return same.category;
  for (const text of [seller, bankCategory]) {
    const hit = hints.find(([, pattern]) => pattern.test(text));
    if (hit) return hit[0];
  }
  return "Shopping";
}

export type ImportRow = Omit<Expense, "id" | "cardId">;

/**
 * Turns the file's rows into purchases. Money coming in is left out, and so
 * are purchases that are already in the budget.
 */
export function readPurchases(
  rows: string[][],
  columns: Columns,
  spendingIs: "negative" | "positive",
  existing: Expense[],
  today: string,
) {
  const keyOf = (e: ImportRow) =>
    `${e.date}|${e.price}|${e.seller.toLowerCase()}`;
  // Counted, because buying the same coffee twice in a day is real.
  const known = new Map<string, number>();
  for (const e of existing) known.set(keyOf(e), (known.get(keyOf(e)) ?? 0) + 1);

  const purchases: ImportRow[] = [];
  let duplicates = 0;
  let unreadable = 0;
  for (const row of rows) {
    const date = parseDate(row[columns.date] ?? "");
    const text = row[columns.amount] ?? "";
    const amount = parseAmount(text);
    // Files with separate debit and credit columns leave this one empty.
    if (date && text === "") continue;
    if (!date || amount === null || date > today) {
      unreadable++;
      continue;
    }
    const price = spendingIs === "negative" ? -amount : amount;
    if (price <= 0) continue;
    const seller =
      (row[columns.seller] ?? "").replace(/\s+/g, " ").slice(0, 60).trim() ||
      "Unknown";
    const purchase = {
      date,
      price: Math.round(price * 100) / 100,
      seller,
      category: guessCategory(seller, row[columns.category] ?? "", existing),
    };
    const seen = known.get(keyOf(purchase)) ?? 0;
    if (seen > 0) {
      known.set(keyOf(purchase), seen - 1);
      duplicates++;
    } else purchases.push(purchase);
  }
  return { purchases, duplicates, unreadable };
}

/** Bank accounts show spending as negative. Most card files don't. */
export function guessSign(rows: string[][], column: number) {
  const amounts = rows.map((r) => parseAmount(r[column] ?? "") ?? 0);
  const negatives = amounts.filter((a) => a < 0).length;
  return negatives > amounts.filter((a) => a > 0).length
    ? "negative"
    : "positive";
}
