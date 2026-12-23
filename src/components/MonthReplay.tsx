import { useEffect, useState } from "react";
import { LuPause, LuPlay, LuRotateCcw } from "react-icons/lu";
import { categories, categoryColor } from "../data/budget";
import { wholeMonth } from "../data/sample";
import { monthOf, shiftMonth, todayIso } from "../lib/dates";
import { dollars, longDate, money } from "../lib/format";
import { sum } from "../lib/summary";
import CardFace from "./CardFace";
import CategoryIcon from "./CategoryIcon";

const { expenses, cards, budgetLimit } = wholeMonth(
  shiftMonth(monthOf(todayIso()), -1),
);
const PACE = 750; // milliseconds between purchases
const GAP = 0.004; // of the ring, between slices
const tilt = ["-rotate-14", "-rotate-5", "rotate-4"];

/** Plays the sample month: each purchase fills the ring and lifts its card. */
export default function MonthReplay() {
  const [still] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [count, setCount] = useState(still ? expenses.length : 1);
  const [playing, setPlaying] = useState(!still);
  const done = count === expenses.length;

  useEffect(() => {
    if (!playing || done) return;
    const timer = setTimeout(() => setCount(count + 1), PACE);
    return () => clearTimeout(timer);
  }, [playing, done, count]);

  const soFar = expenses.slice(0, count);
  const latest = soFar[count - 1];
  const shares = categories.map(
    (c) =>
      sum(soFar.filter((e) => e.category === c).map((e) => e.price)) /
      budgetLimit,
  );
  const left = budgetLimit - sum(soFar.map((e) => e.price));

  const press = () => {
    if (done) setCount(1);
    setPlaying(done || !playing);
  };
  const [label, Icon] = done
    ? ["Replay", LuRotateCcw]
    : playing
      ? ["Pause", LuPause]
      : ["Play", LuPlay];

  return (
    <div className="grid items-center gap-5 lg:grid-cols-[1fr_24rem_1fr] lg:gap-10">
      <div aria-hidden className="relative hidden h-80 lg:block">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className={`absolute right-0 w-72 origin-bottom-right transition-transform duration-500 ${tilt[i]} ${card.id === latest.cardId ? "-translate-x-6 -translate-y-9" : ""}`}
            style={{ top: `${i * 4.5}rem` }}
          >
            <CardFace card={card} />
          </div>
        ))}
      </div>

      <div className="bg-surface rounded-[2rem] p-6 shadow-2xl sm:p-7">
        <div className="relative mx-auto max-w-68">
          <svg viewBox="0 0 200 200" className="-rotate-90" aria-hidden>
            <g fill="none" strokeWidth="30">
              <circle cx="100" cy="100" r="84" stroke="var(--color-soft)" />
              {categories.map((c, i) => {
                const start = shares.slice(0, i).reduce((t, s) => t + s, 0);
                return (
                  <circle
                    key={c}
                    cx="100"
                    cy="100"
                    r="84"
                    pathLength="1"
                    stroke={categoryColor[c]}
                    strokeDasharray={`${Math.max(0, shares[i] - GAP)} 2`}
                    strokeDashoffset={-start}
                    opacity={shares[i] ? 1 : 0}
                    className="transition-all duration-500"
                  />
                );
              })}
            </g>
          </svg>
          <p className="absolute inset-0 grid place-content-center text-center">
            <span className="text-5xl font-bold tracking-tighter tabular-nums">
              {dollars(left)}
            </span>
            <span className="text-muted mt-1">left to spend</span>
          </p>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            aria-label={label}
            title={label}
            onClick={press}
            className="btn btn-brand size-12 shrink-0 p-0"
          >
            <Icon size={20} aria-hidden />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{longDate(latest.date)}</p>
            <input
              type="range"
              min={1}
              max={expenses.length}
              value={count}
              aria-label="Move through the month"
              aria-valuetext={`${longDate(latest.date)}, ${dollars(left)} left`}
              onChange={(e) => {
                setPlaying(false);
                setCount(Number(e.target.value));
              }}
              className="accent-brand h-8 w-full cursor-pointer"
            />
          </div>
        </div>
      </div>

      <ul aria-label="Latest purchases" className="space-y-2.5 lg:max-w-80">
        {soFar
          .slice(-4)
          .reverse()
          .map((e, i) => (
            <li
              key={e.id}
              className={`bg-surface arrive flex items-center gap-3 rounded-2xl p-3 pr-5 shadow-lg ${i === 3 ? "max-lg:hidden" : ""}`}
            >
              <CategoryIcon category={e.category} />
              <span className="min-w-0 flex-1 truncate font-semibold">
                {e.seller}
              </span>
              <span className="font-semibold tabular-nums">
                {money(e.price)}
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
