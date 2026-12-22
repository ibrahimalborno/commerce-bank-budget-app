import { useMemo, useState } from "react";
import { LuSearch } from "react-icons/lu";
import { categories, expenses } from "../data/budget";
import { money, shortDate } from "../lib/format";
import CategoryIcon from "./CategoryIcon";
import ExpenseList from "./ExpenseList";

const sorts = {
  newest: "Newest first",
  oldest: "Oldest first",
  highest: "Highest price",
  lowest: "Lowest price",
};
type Sort = keyof typeof sorts;

export default function ExpenseTable() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<Sort>("newest");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expenses
      .filter((e) => category === "All" || e.category === category)
      .filter((e) => `${e.seller} ${e.category}`.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sort === "highest") return b.price - a.price;
        if (sort === "lowest") return a.price - b.price;
        return sort === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date);
      });
  }, [query, category, sort]);

  const total = rows.reduce((t, e) => t + e.price, 0);

  return (
    <section className="panel">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="relative">
          <LuSearch
            size={18}
            aria-hidden
            className="text-body absolute top-3.5 left-3.5"
          />
          <input
            type="search"
            className="field pl-10"
            placeholder="Search expenses"
            aria-label="Search expenses"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="field"
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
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

      <p className="mt-5 mb-2 flex justify-between gap-4" aria-live="polite">
        <span className="text-body">
          {rows.length} {rows.length === 1 ? "expense" : "expenses"}
        </span>
        <strong className="tabular-nums">Total {money(total)}</strong>
      </p>

      {rows.length === 0 ? (
        <p className="border-line text-body border-t py-12 text-center">
          No expenses match. Try another search or category.
        </p>
      ) : (
        <>
          <div className="border-line border-t sm:hidden">
            <ExpenseList expenses={rows} />
          </div>
          <table className="hidden w-full text-left sm:table">
            <thead>
              <tr className="border-line text-body border-y text-sm">
                <th className="py-3 font-semibold">Seller</th>
                <th className="py-3 font-semibold">Category</th>
                <th className="py-3 font-semibold">Date</th>
                <th className="py-3 text-right font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {rows.map((e) => (
                <tr key={e.id} className="hover:bg-ground">
                  <td className="py-2.5 font-semibold">
                    <span className="flex items-center gap-3">
                      <CategoryIcon category={e.category} />
                      {e.seller}
                    </span>
                  </td>
                  <td>{e.category}</td>
                  <td>{shortDate(e.date)}</td>
                  <td className="text-right font-semibold tabular-nums">
                    {money(e.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
