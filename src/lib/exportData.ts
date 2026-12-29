import type { BudgetData } from "../data/budget";

function download(name: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

function cell(value: string): string {
  // Spreadsheets run cells that start like this as formulas.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function purchasesCsv({ cards, expenses }: BudgetData): string {
  const rows = expenses.map((e) => {
    const card = cards.find((c) => c.id === e.cardId);
    return [
      e.date,
      cell(e.seller),
      e.price.toFixed(2),
      e.category,
      card ? cell(`${card.name} ${card.last4}`) : "",
    ].join(",");
  });
  return ["Date,Description,Amount,Category,Card", ...rows].join("\r\n");
}

export const downloadPurchases = (data: BudgetData, today: string) =>
  download(`purchases-${today}.csv`, "text/csv", purchasesCsv(data));

export function downloadEverything(data: BudgetData, today: string) {
  const { budgetLimit, limits, expenses, cards, bills, goals } = data;
  download(
    `budget-${today}.json`,
    "application/json",
    JSON.stringify(
      { budgetLimit, limits, expenses, cards, bills, goals },
      null,
      2,
    ),
  );
}
