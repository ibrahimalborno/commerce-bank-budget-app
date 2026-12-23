// Dates are plain YYYY-MM-DD strings and months are YYYY-MM, so nothing
// shifts by a day between time zones.

const pad = (n: number) => String(n).padStart(2, "0");

export function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const monthOf = (isoDate: string) => isoDate.slice(0, 7);
export const dayOf = (isoDate: string) => Number(isoDate.slice(8));

export function daysIn(month: string): number {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m, 0).getDate();
}

export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split("-").map(Number);
  const moved = new Date(y, m - 1 + by, 1);
  return `${moved.getFullYear()}-${pad(moved.getMonth() + 1)}`;
}

/** Day 31 becomes the last day in shorter months. */
export const dateIn = (month: string, day: number) =>
  `${month}-${pad(Math.min(day, daysIn(month)))}`;

function format(month: string, options: Intl.DateTimeFormatOptions) {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", options);
}
export const monthName = (month: string) => format(month, { month: "long" });
export const monthShort = (month: string) => format(month, { month: "short" });
export const monthLabel = (month: string) =>
  format(month, { month: "long", year: "numeric" });
