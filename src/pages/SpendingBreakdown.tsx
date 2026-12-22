import CategoryBars from "../components/CategoryBars";
import MonthCompare from "../components/charts/MonthCompare";
import RunningTotalChart from "../components/charts/RunningTotalChart";
import TrendChart from "../components/charts/TrendChart";
import PageHeader from "../components/PageHeader";
import {
  byCategory,
  month,
  previousMonth,
  previousSpent,
  spent,
  year,
} from "../data/budget";
import { dollars, money, percent } from "../lib/format";

const biggestRise = [...byCategory].sort(
  (a, b) => b.amount - b.previous - (a.amount - a.previous),
)[0];
const rise = biggestRise.amount - biggestRise.previous;

function change(amount: number, previous: number) {
  const diff = Math.round(amount - previous);
  if (diff === 0) return "No change";
  return `${diff > 0 ? "+" : "−"}${dollars(Math.abs(diff))}`;
}

export default function SpendingBreakdown() {
  return (
    <>
      <PageHeader title="Reports" sample>
        {rise > 0
          ? `${biggestRise.category} rose the most in ${month} ${year}, up ${dollars(rise)} from ${previousMonth}.`
          : `No category rose in ${month} ${year}.`}
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="panel">
          <h2 className="mb-4 text-xl">Spending so far in {month}</h2>
          <RunningTotalChart />
        </section>
        <section className="panel">
          <h2 className="mb-4 text-xl">Watched categories by month</h2>
          <TrendChart />
        </section>
        <section className="panel">
          <h2 className="mb-4 text-xl">
            {month} compared with {previousMonth}
          </h2>
          <MonthCompare />
        </section>
        <section className="panel">
          <h2 className="mb-4 text-xl">Share of {month} spending</h2>
          <CategoryBars />
        </section>

        <section className="panel lg:col-span-2">
          <h2 className="mb-3 text-xl">All categories</h2>
          <table className="w-full text-right text-sm tabular-nums sm:text-base">
            <thead>
              <tr className="border-line text-body border-b text-sm">
                <th className="py-3 text-left font-semibold">Category</th>
                <th className="py-3 font-semibold">Amount</th>
                <th className="py-3 font-semibold">Share</th>
                <th className="py-3 font-semibold">vs {previousMonth}</th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {byCategory.map((c) => (
                <tr key={c.category}>
                  <th scope="row" className="py-3 text-left font-semibold">
                    {c.category}
                  </th>
                  <td>{money(c.amount)}</td>
                  <td>{percent(c.share)}</td>
                  <td>{change(c.amount, c.previous)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-ink border-t-2 font-bold">
                <th scope="row" className="py-3 text-left">
                  Total
                </th>
                <td>{money(spent)}</td>
                <td>100%</td>
                <td>{change(spent, previousSpent)}</td>
              </tr>
            </tfoot>
          </table>
        </section>
      </div>
    </>
  );
}
