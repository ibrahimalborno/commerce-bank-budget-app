import { useState } from "react";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";

/** Type a price to see if it fits before buying. */
export default function AffordCheck() {
  const { safe, daysLeft } = useBudget();
  const [price, setPrice] = useState("");
  const cost = Number(price);
  const left = safe - cost;

  return (
    <>
      <h2 className="text-3xl">Can I afford it?</h2>
      <label htmlFor="afford" className="text-muted mt-1.5 mb-3 block">
        Type a price before you buy.
      </label>
      <div className="relative">
        <span className="absolute top-2.5 left-4 text-xl font-semibold">$</span>
        <input
          id="afford"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="120"
          className="field pl-9 text-xl font-semibold"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      <p aria-live="polite" className="mt-3 min-h-12">
        {cost > 0 &&
          (left >= 0 ? (
            <>
              <strong>Yes.</strong> You'd have {dollars(left)} left, or{" "}
              {dollars(left / daysLeft)} a day.
            </>
          ) : (
            <>
              <strong className="text-alert">Not this month.</strong> It would
              put you {dollars(-left)} over.
            </>
          ))}
      </p>
    </>
  );
}
