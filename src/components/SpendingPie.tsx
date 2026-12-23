import { useState } from "react";
import { categoryColor } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { sum } from "../lib/summary";
import PieChart, { type Slice } from "./charts/PieChart";

/** The month's spending as a pie, split by category or by card. */
export default function SpendingPie() {
  const { byCategory, cards, monthExpenses } = useBudget();
  const [view, setView] = useState<"category" | "card">("category");

  const paidWith = (ids: (string | null)[]) =>
    sum(
      monthExpenses.filter((e) => ids.includes(e.cardId)).map((e) => e.price),
    );

  // There are six chart colors, so any cards past the sixth share one slice.
  const slices: Slice[] =
    view === "category"
      ? byCategory.map((c) => ({
          label: c.category,
          value: c.amount,
          color: categoryColor[c.category],
        }))
      : [
          ...cards.slice(0, 6).map((c, i) => ({
            label: `${c.name} ${c.last4}`,
            value: paidWith([c.id]),
            color: `var(--color-cat-${i + 1})`,
          })),
          {
            label: cards.length > 6 ? "Other cards and cash" : "Cash or other",
            value: paidWith([null, ...cards.slice(6).map((c) => c.id)]),
            color: "var(--color-edge)",
          },
        ];

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl">Where it went</h2>
        <div
          role="group"
          aria-label="Split by"
          className="bg-canvas flex rounded-full p-1"
        >
          {(["category", "card"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className="aria-pressed:bg-brand aria-pressed:text-on-brand min-h-10 rounded-full px-4 text-sm font-semibold"
            >
              By {v}
            </button>
          ))}
        </div>
      </div>
      <PieChart key={view} slices={slices} />
    </>
  );
}
