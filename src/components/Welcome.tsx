import { type FormEvent, useState } from "react";
import { useBudget } from "../lib/budgetContext";

/** The first thing a new account sees. */
export default function Welcome() {
  const { update } = useBudget();
  const [amount, setAmount] = useState("");
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    update({ budgetLimit: Number(amount) });
  };
  return (
    <section className="bg-panel text-on-panel flex flex-col justify-center rounded-3xl p-6 sm:p-10 lg:col-span-7">
      <h2 className="text-3xl tracking-tight sm:text-5xl">
        What can you spend each month?
      </h2>
      <p className="mt-3 max-w-lg text-lg">
        A rough number is fine. You can change it in Plan whenever you like.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-7 flex max-w-md flex-col gap-2 sm:flex-row"
      >
        <div className="text-ink relative flex-1">
          <span className="absolute top-2.5 left-4 text-xl font-semibold">
            $
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="1"
            max="10000000"
            required
            aria-label="Monthly budget in dollars"
            className="field pl-9 text-xl font-semibold"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn bg-on-panel text-panel min-h-12 px-7 hover:opacity-90"
        >
          Set budget
        </button>
      </form>
    </section>
  );
}
