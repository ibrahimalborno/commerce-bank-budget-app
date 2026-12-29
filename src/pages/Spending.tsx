import { useSearchParams } from "react-router";
import { useState } from "react";
import { LuDownload, LuUpload } from "react-icons/lu";
import ImportPurchases from "../components/ImportPurchases";
import MonthPicker from "../components/MonthPicker";
import PageTop from "../components/PageTop";
import SpendingExplorer from "../components/SpendingExplorer";
import { useBudget } from "../lib/budgetContext";
import { monthName } from "../lib/dates";
import { downloadPurchases } from "../lib/exportData";
import { money } from "../lib/format";

export default function Spending() {
  const budget = useBudget();
  const { month, monthExpenses, spent, today } = budget;
  const [importing, setImporting] = useState(false);
  const [params] = useSearchParams();
  const query = params.get("q") ?? "";
  return (
    <>
      <PageTop
        title="Spending"
        action={
          <div className="flex flex-wrap gap-2">
            <MonthPicker />
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => setImporting(true)}
            >
              <LuUpload size={18} aria-hidden />
              Import
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => downloadPurchases(budget, today)}
            >
              <LuDownload size={18} aria-hidden />
              Export
            </button>
          </div>
        }
      >
        {monthExpenses.length}{" "}
        {monthExpenses.length === 1 ? "purchase" : "purchases"} in{" "}
        {monthName(month)}, {money(spent)} in total.
      </PageTop>
      <div className="card">
        {/* The key applies a new search from the top bar. */}
        <SpendingExplorer key={query} initialQuery={query} editable />
      </div>
      {importing && <ImportPurchases onClose={() => setImporting(false)} />}
    </>
  );
}
