import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import type { Category, Expense } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { dollars, money } from "../lib/format";
import { sum } from "../lib/summary";
import DayList from "./DayList";

const sorts = {
  newest: "Newest first",
  oldest: "Oldest first",
  highest: "Highest price",
  lowest: "Lowest price",
};
type Sort = keyof typeof sorts;

interface SpendingExplorerProps {
  /** Caps how many purchases are listed, for a preview. */
  limit?: number;
  initialQuery?: string;
  /** Lets purchases be removed. */
  editable?: boolean;
}

export default function SpendingExplorer({
  limit = Infinity,
  initialQuery = "",
  editable,
}: SpendingExplorerProps) {
  const { byCategory, cards, expenses, spent, update } = useBudget();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "Everything">(
    "Everything",
  );
  const [sort, setSort] = useState<Sort>("newest");

  const filters: { name: Category | "Everything"; amount: number }[] = [
    { name: "Everything", amount: spent },
    ...byCategory.map((c) => ({ name: c.category, amount: c.amount })),
  ];

  const remove = (gone: Expense) =>
    update(
      { expenses: expenses.filter((e) => e.id !== gone.id) },
      `Removed ${gone.seller}`,
    );

  const q = query.trim().toLowerCase();
  const rows = expenses
    .filter((e) => category === "Everything" || e.category === category)
    .filter((e) => {
      const card = cards.find((c) => c.id === e.cardId);
      return `${e.seller} ${e.category} ${card?.name} ${card?.last4}`
        .toLowerCase()
        .includes(q);
    })
    .sort((a, b) => {
      if (sort === "highest") return b.price - a.price;
      if (sort === "lowest") return a.price - b.price;
      return sort === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date);
    });
  const total = sum(rows.map((e) => e.price));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <div
        role="group"
        aria-label="Category"
        className="flex flex-wrap content-start gap-1.5 lg:flex-col"
      >
        {filters.map((f) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={category === f.name}
            onClick={() => setCategory(f.name)}
            className="border-line hover:border-edge aria-pressed:bg-brand aria-pressed:border-brand aria-pressed:text-on-brand flex min-h-11 items-center justify-between gap-3 rounded-full border px-4 font-semibold lg:rounded-xl"
          >
            {f.name}
            <span className="hidden font-normal tabular-nums sm:inline">
              {dollars(f.amount)}
            </span>
          </button>
        ))}
      </div>

      <div>
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative">
            <LuSearch
              size={20}
              aria-hidden
              className="text-muted absolute top-3.5 left-4"
            />
            <input
              type="search"
              className="field pl-11"
              placeholder="Search by shop or card"
              aria-label="Search spending"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="field"
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
          >
            {Object.entries(sorts).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <p
          aria-live="polite"
          className="mt-5 mb-6 flex justify-between gap-4 text-lg font-bold"
        >
          <span>
            {rows.length} {rows.length === 1 ? "purchase" : "purchases"}
          </span>
          <span className="tabular-nums">{money(total)}</span>
        </p>
        {rows.length === 0 ? (
          <p className="text-muted py-12 text-lg">
            Nothing matches. Try another search or category.
          </p>
        ) : (
          <DayList
            expenses={rows.slice(0, limit)}
            onRemove={editable ? remove : undefined}
            grouped={sort === "newest" || sort === "oldest"}
          />
        )}
        {rows.length > limit && (
          <p className="text-muted mt-6">
            Showing {limit} of {rows.length}.
          </p>
        )}
      </div>
    </div>
  );
}
