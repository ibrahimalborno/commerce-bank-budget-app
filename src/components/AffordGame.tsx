import { useState } from "react";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";

const wishes = [
  { name: "new sneakers", price: 95 },
  { name: "a weekend trip", price: 640 },
  { name: "a new phone", price: 1100 },
  { name: "a used car", price: 6500 },
];

/** Pick something to want, and the budget answers. */
export default function AffordGame() {
  const { safe, daysLeft } = useBudget();
  const [wish, setWish] = useState(wishes[1]);
  const left = safe - wish.price;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <div>
        <h2 className="text-5xl leading-[1.04] tracking-tighter sm:text-7xl">
          Can I afford{" "}
          <span className="text-brand decoration-soft underline decoration-8 underline-offset-8">
            {wish.name}?
          </span>
        </h2>
        <div
          role="group"
          aria-label="Things to buy"
          className="mt-10 flex flex-wrap gap-2"
        >
          {wishes.map((w) => (
            <button
              key={w.name}
              type="button"
              aria-pressed={w === wish}
              onClick={() => setWish(w)}
              className="btn btn-line aria-pressed:bg-brand aria-pressed:border-brand aria-pressed:text-on-brand"
            >
              {w.name
                .replace(/^(a|new) /, "")
                .replace(/^./, (c) => c.toUpperCase())}
              <span className="font-normal">{dollars(w.price)}</span>
            </button>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className={`rounded-[2rem] p-8 transition-colors sm:p-10 ${left >= 0 ? "bg-soft" : "bg-alert text-surface"}`}
      >
        <p className="text-7xl font-bold tracking-tighter sm:text-8xl">
          {left >= 0 ? "Yes." : "Not yet."}
        </p>
        <p className="mt-4 text-xl">
          {left >= 0
            ? `You'd still have ${dollars(left)}, or ${dollars(left / daysLeft)} a day until the month ends.`
            : `You're ${dollars(-left)} short this month. Make it a savings goal instead.`}
        </p>
      </div>
    </div>
  );
}
