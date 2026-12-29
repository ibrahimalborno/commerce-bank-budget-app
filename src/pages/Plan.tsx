import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import BillForm from "../components/BillForm";
import Bills from "../components/Bills";
import CategoryLimits from "../components/CategoryLimits";
import GoalForm from "../components/GoalForm";
import Goals from "../components/Goals";
import MonthPicker from "../components/MonthPicker";
import PageTop from "../components/PageTop";
import { useBudget } from "../lib/budgetContext";
import { monthName } from "../lib/dates";
import { dollars } from "../lib/format";
import { sum } from "../lib/summary";

export default function Plan() {
  const {
    budgetLimit,
    limits,
    goals,
    isCurrent,
    month,
    monthBills,
    saved,
    billsDue,
    update,
  } = useBudget();
  const [addingBill, setAddingBill] = useState(false);
  const [addingGoal, setAddingGoal] = useState(false);
  const spare = budgetLimit - sum(Object.values(limits));

  return (
    <>
      <PageTop title="Plan" action={<MonthPicker />}>
        Your budget, bills and goals.
      </PageTop>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section className="card">
          <label htmlFor="budget" className="text-xl font-bold">
            Monthly budget
          </label>
          <div className="relative mt-4">
            <span className="absolute top-3 left-4 text-3xl font-bold">$</span>
            <input
              id="budget"
              type="number"
              inputMode="decimal"
              min="0"
              className="field min-h-16 pl-10 text-3xl font-bold"
              value={budgetLimit || ""}
              onChange={(e) =>
                update({ budgetLimit: Math.max(0, Number(e.target.value)) })
              }
            />
          </div>
          <p className="text-muted mt-3 mb-8">
            {spare >= 0
              ? `Your limits below leave ${dollars(spare)} of it unassigned.`
              : `Your limits below add up to ${dollars(-spare)} more than this.`}
          </p>
          <h2 className="mb-5 text-xl">Limits</h2>
          <CategoryLimits editable />
        </section>

        <div className="grid gap-4">
          <section className="card">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl">Bills in {monthName(month)}</h2>
              {isCurrent && (
                <button
                  type="button"
                  className="btn btn-soft px-4 text-sm"
                  onClick={() => setAddingBill(true)}
                >
                  <LuPlus size={18} aria-hidden />
                  Add bill
                </button>
              )}
            </div>
            <p className="text-muted mt-1 mb-2">
              {billsDue > 0
                ? `${dollars(billsDue)} still to pay. Tick one off when it's paid.`
                : monthBills.length && monthBills.every((b) => b.paid)
                  ? "All paid."
                  : ""}
            </p>
            <Bills editable />
          </section>
          <section className="card">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl">Goals</h2>
              <button
                type="button"
                className="btn btn-soft px-4 text-sm"
                onClick={() => setAddingGoal(true)}
              >
                <LuPlus size={18} aria-hidden />
                Add goal
              </button>
            </div>
            <p className="text-muted mt-1 mb-4">
              {goals.length > 0 && `${dollars(saved)} saved so far.`}
            </p>
            <Goals editable />
          </section>
        </div>
      </div>
      {addingBill && <BillForm onClose={() => setAddingBill(false)} />}
      {addingGoal && <GoalForm onClose={() => setAddingGoal(false)} />}
    </>
  );
}
