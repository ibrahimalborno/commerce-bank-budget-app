import { type FormEvent, useState } from "react";
import Bills from "../components/Bills";
import CategoryLimits from "../components/CategoryLimits";
import Goals from "../components/Goals";
import PageTop from "../components/PageTop";
import { month } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";
import { sum } from "../lib/summary";

export default function Plan() {
  const { budgetLimit, limits, goals, saved, billsDue, update } = useBudget();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const spare = budgetLimit - sum(Object.values(limits));

  const addGoal = (e: FormEvent) => {
    e.preventDefault();
    update(
      {
        goals: [
          ...goals,
          {
            id: crypto.randomUUID(),
            name: name.trim(),
            target: Number(target),
            saved: 0,
          },
        ],
      },
      `Added ${name.trim()}`,
    );
    setName("");
    setTarget("");
  };

  const removeGoal = (id: string) =>
    update(
      { goals: goals.filter((g) => g.id !== id) },
      `Removed ${goals.find((g) => g.id === id)?.name}`,
    );

  return (
    <>
      <PageTop title="Plan">Your budget, bills and goals.</PageTop>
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
            <h2 className="text-xl">Bills in {month}</h2>
            <p className="text-muted mt-1 mb-2">
              {billsDue > 0
                ? `${dollars(billsDue)} still to pay. Tick one off when it's paid.`
                : "All paid."}
            </p>
            <Bills />
          </section>
          <section className="card">
            <h2 className="text-xl">Goals</h2>
            <p className="text-muted mt-1 mb-4">
              {dollars(saved)} saved so far.
            </p>
            <Goals onRemove={removeGoal} />
            <form
              onSubmit={addGoal}
              className="border-line mt-6 grid grid-cols-[1fr_7rem] items-end gap-3 border-t pt-5"
            >
              <div>
                <label htmlFor="goal-name" className="field-label">
                  New goal
                </label>
                <input
                  id="goal-name"
                  className="field"
                  placeholder="Concert trip"
                  maxLength={30}
                  pattern=".*\S.*"
                  title="Give the goal a name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="goal-target" className="field-label">
                  Target ($)
                </label>
                <input
                  id="goal-target"
                  type="number"
                  min="1"
                  max="10000000"
                  className="field"
                  required
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-brand col-span-2">
                Add goal
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}
