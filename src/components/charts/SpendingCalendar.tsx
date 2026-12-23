import { useState } from "react";
import { dayOf, daysInMonth, isoDay, month, today } from "../../data/budget";
import { useBudget } from "../../lib/budgetContext";
import { dollars, longDate, money } from "../../lib/format";
import { sum } from "../../lib/summary";
import DayList from "../DayList";

const [year, monthNumber] = today.split("-").map(Number);
const firstWeekday = new Date(year, monthNumber - 1, 1).getDay();
// Uneven steps, so rent day doesn't wash out every other day.
const steps = [0, 30, 75, 150];
const strength = ["0%", "18%", "40%", "60%", "100%"];

/** Each day is shaded by how much was spent. Pick one to see its purchases. */
export default function SpendingCalendar() {
  const { expenses } = useBudget();
  const [picked, setPicked] = useState(today);
  const rows = expenses.filter((e) => e.date === picked);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <div
          aria-hidden
          className="text-muted mb-1.5 grid grid-cols-7 gap-1.5 text-center text-xs font-semibold"
        >
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: daysInMonth }, (_, i) => {
            const date = isoDay(i + 1);
            const total = sum(
              expenses.filter((e) => e.date === date).map((e) => e.price),
            );
            const level = steps.filter((s) => total > s).length;
            return (
              <button
                key={date}
                type="button"
                disabled={i + 1 > dayOf(today)}
                aria-pressed={picked === date}
                aria-label={`${month} ${i + 1}, ${money(total)}`}
                onClick={() => setPicked(date)}
                className={`border-line aria-pressed:outline-ink flex h-13 flex-col items-center justify-center rounded-xl border text-sm leading-tight font-semibold outline-offset-1 disabled:cursor-default disabled:border-dashed disabled:opacity-50 aria-pressed:outline-3 sm:h-15 ${level > 3 ? "text-on-brand" : ""}`}
                style={{
                  gridColumnStart: i === 0 ? firstWeekday + 1 : undefined,
                  background: `color-mix(in srgb, var(--color-brand) ${strength[level]}, var(--color-surface))`,
                }}
              >
                {i + 1}
                {total > 0 && (
                  <span className="text-[0.6875rem] font-medium">
                    {dollars(total)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div aria-live="polite">
        <h3 className="mb-2 text-lg">{longDate(picked)}</h3>
        {rows.length ? (
          <DayList expenses={rows} />
        ) : (
          <p className="text-muted">Nothing spent. Nice.</p>
        )}
      </div>
    </div>
  );
}
