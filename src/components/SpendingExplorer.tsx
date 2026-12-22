import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import { type Category, byCategory, expenses, spent } from "../data/budget";
import { dollars, money } from "../lib/format";
import DayList from "./DayList";

const sorts = {
  newest: "Newest first",
  oldest: "Oldest first",
  highest: "Highest price",
  lowest: "Lowest price",
};
type Sort = keyof typeof sorts;

const filters: { name: Category | "Everything"; amount: number }[] = [
  { name: "Everything", amount: spent },
  ...byCategory.map((c) => ({ name: c.category, amount: c.amount })),
];

/** `limit` caps how many purchases are listed, for a preview. */
export default function SpendingExplorer({
  limit = Infinity,
}: {
  limit?: number;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "Everything">(
    "Everything",
  );
  const [sort, setSort] = useState<Sort>("newest");

  const q = query.trim().toLowerCase();
  const rows = expenses
    .filter((e) => category === "Everything" || e.category === category)
    .filter((e) => `${e.seller} ${e.category}`.toLowerCase().includes(q))
    .sort((a, b) => {
      if (sort === "highest") return b.price - a.price;
      if (sort === "lowest") return a.price - b.price;
      return sort === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date);
    });
  const total = rows.reduce((t, e) => t + e.price, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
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
            className="border-paper-line hover:border-ink aria-pressed:bg-ink aria-pressed:border-ink flex min-h-11 items-center justify-between gap-3 rounded-full border px-4 font-bold aria-pressed:text-white lg:rounded-xl"
          >
            {f.name}
            <span className="meta hidden font-normal sm:inline">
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
              className="text-stone absolute top-3.5 left-4"
            />
            <input
              type="search"
              className="field pl-11"
              placeholder="Search by seller"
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
          <span className="font-mono">{money(total)}</span>
        </p>
        {rows.length === 0 ? (
          <p className="text-stone py-12 text-lg">
            Nothing matches. Try another search or category.
          </p>
        ) : (
          <DayList
            expenses={rows.slice(0, limit)}
            grouped={sort === "newest" || sort === "oldest"}
          />
        )}
        {rows.length > limit && (
          <p className="text-stone mt-6">
            Showing {limit} of {rows.length}.
          </p>
        )}
      </div>
    </div>
  );
}
