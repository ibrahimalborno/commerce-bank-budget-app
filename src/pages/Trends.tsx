import CategoryTrends from "../components/charts/CategoryTrends";
import RunningTotalChart from "../components/charts/RunningTotalChart";
import PageTop from "../components/PageTop";
import {
  byCategory,
  month,
  previousMonth,
  previousSpent,
  spent,
} from "../data/budget";
import { dollars, money, percent } from "../lib/format";

const top = [...byCategory].sort(
  (a, b) => b.amount - b.previous - (a.amount - a.previous),
)[0];
const rise = top.amount - top.previous;

function change(amount: number, previous: number) {
  const diff = Math.round(amount - previous);
  if (diff === 0) return "0";
  return `${diff > 0 ? "+" : "−"}${dollars(Math.abs(diff))}`;
}

export default function Trends() {
  return (
    <>
      <PageTop
        title={
          rise > 0
            ? `${top.category} went up ${dollars(rise)}.`
            : "Nothing went up."
        }
        sample
      >
        {month} compared with {previousMonth}.
      </PageTop>

      <div className="slab paper">
        <div className="wrap pt-14 pb-28 lg:pt-20 lg:pb-32">
          <h2 className="mb-10 text-3xl sm:text-5xl">
            Six months, six categories
          </h2>
          <CategoryTrends />
        </div>
      </div>

      <div className="slab bg-signal text-ink">
        <div className="wrap pt-14 pb-28 lg:pt-20 lg:pb-32">
          <h2 className="mb-8 text-3xl sm:text-5xl">How {month} filled up</h2>
          <div className="bg-paper rounded-[2rem] p-4 pt-6 sm:p-8">
            <RunningTotalChart />
          </div>
        </div>
      </div>

      <div className="slab paper flex-1">
        <div className="wrap pt-14 pb-32 lg:pt-20 lg:pb-24">
          <h2 className="mb-6 text-3xl sm:text-5xl">The exact numbers</h2>
          <table className="w-full text-right font-mono text-sm sm:text-lg">
            <thead className="text-stone font-sans text-sm">
              <tr className="border-ink border-b-2">
                <th className="py-3 text-left">Category</th>
                <th>Amount</th>
                <th>Share</th>
                <th>vs {previousMonth}</th>
              </tr>
            </thead>
            <tbody className="divide-paper-line divide-y">
              {byCategory.map((c) => (
                <tr key={c.category}>
                  <th scope="row" className="py-3.5 text-left font-sans">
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
                <th scope="row" className="py-3.5 text-left font-sans">
                  Total
                </th>
                <td>{money(spent)}</td>
                <td>100%</td>
                <td>{change(spent, previousSpent)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  );
}
