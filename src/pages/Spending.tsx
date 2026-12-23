import { useSearchParams } from "react-router-dom";
import PageTop from "../components/PageTop";
import SpendingExplorer from "../components/SpendingExplorer";
import { month } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { money } from "../lib/format";

export default function Spending() {
  const { expenses, spent } = useBudget();
  const [params] = useSearchParams();
  const query = params.get("q") ?? "";
  return (
    <>
      <PageTop title="Spending">
        {expenses.length} purchases in {month}, {money(spent)} in total.
      </PageTop>
      <div className="card">
        {/* The key applies a new search from the top bar. */}
        <SpendingExplorer key={query} initialQuery={query} editable />
      </div>
    </>
  );
}
