import CategoryTrends from "../components/charts/CategoryTrends";
import MonthsChart from "../components/charts/MonthsChart";
import RunningTotalChart from "../components/charts/RunningTotalChart";
import SpendingCalendar from "../components/charts/SpendingCalendar";
import MonthPicker from "../components/MonthPicker";
import PageTop from "../components/PageTop";
import { useBudget } from "../lib/budgetContext";
import { monthName, monthShort, shiftMonth } from "../lib/dates";
import { dollars, money, percent } from "../lib/format";

function change(amount: number, previous: number) {
  const diff = Math.round(amount - previous);
  if (diff === 0) return "0";
  return `${diff > 0 ? "+" : "−"}${dollars(Math.abs(diff))}`;
}

export default function Trends() {
  const { byCategory, month, spent, previousSpent } = useBudget();
  const before = shiftMonth(month, -1);
  const top = byCategory.reduce((a, b) =>
    b.amount - b.previous > a.amount - a.previous ? b : a,
  );
  const rise = top.amount - top.previous;

  return (
    <>
      <PageTop title="Trends" action={<MonthPicker />}>
        {rise >= 1
          ? `${top.category} rose the most: ${dollars(rise)} more than in ${monthName(before)}.`
          : `Nothing is higher than in ${monthName(before)}.`}
      </PageTop>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <h2 className="mb-5 text-xl">How {monthName(month)} added up</h2>
          <RunningTotalChart />
        </section>
        <section className="card">
          <h2 className="mb-5 text-xl">Last six months</h2>
          <MonthsChart />
        </section>
        <section className="card lg:col-span-2">
          <h2 className="mb-5 text-xl">Day by day</h2>
          <SpendingCalendar key={month} />
        </section>
        <section className="card lg:col-span-2">
          <h2 className="mb-6 text-xl">Each category</h2>
          <CategoryTrends />
        </section>
        <section className="card lg:col-span-2">
          <h2 className="mb-3 text-xl">The exact numbers</h2>
          <table className="w-full text-right text-sm tabular-nums sm:text-base">
            <thead className="text-muted text-sm">
              <tr className="border-line border-b">
                <th className="py-3 text-left">Category</th>
                <th>Amount</th>
                <th>Share</th>
                <th>vs {monthShort(before)}</th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {byCategory.map((c) => (
                <tr key={c.category}>
                  <th scope="row" className="py-3 text-left font-medium">
                    {c.category}
                  </th>
                  <td>{money(c.amount)}</td>
                  <td>{percent(c.share)}</td>
                  <td>{change(c.amount, c.previous)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-edge border-t font-bold">
                <th scope="row" className="py-3 text-left">
                  Total
                </th>
                <td>{money(spent)}</td>
                <td>{spent ? "100%" : "0%"}</td>
                <td>{change(spent, previousSpent)}</td>
              </tr>
            </tfoot>
          </table>
        </section>
      </div>
    </>
  );
}
