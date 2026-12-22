import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BudgetRoom from "../components/BudgetRoom";
import DayList from "../components/DayList";
import Splurges from "../components/Splurges";
import {
  byCategory,
  daysLeft,
  expenses,
  month,
  previousMonth,
  previousSpent,
  savedSoFar,
  spent,
} from "../data/budget";
import { dollars, percent } from "../lib/format";
import { getUser } from "../lib/session";
import { useRoom } from "../lib/useRoom";

const recent = expenses.slice(-5).reverse();
const change = spent - previousSpent;

const facts = [
  { value: dollars(spent), label: `spent in ${month}` },
  {
    value: dollars(Math.abs(change)),
    label: `${change >= 0 ? "more" : "less"} than ${previousMonth}`,
  },
  { value: dollars(savedSoFar), label: "saved so far" },
];

export default function Overview() {
  const [question, setQuestion] = useState("");
  const [highlight, setHighlight] = useState<string | null>(null);
  const navigate = useNavigate();
  const room = useRoom();
  const user = getUser();
  const name = user?.username || user?.full_name;

  const askCoach = (e: FormEvent) => {
    e.preventDefault();
    navigate("/coach", { state: { question } });
  };

  return (
    <>
      <div className="wrap grid items-center gap-x-8 gap-y-10 pt-6 pb-20 md:grid-cols-2 lg:grid-cols-[1.15fr_1.1fr_0.9fr] lg:pb-24">
        <div>
          <h1 className="text-haze text-xl tracking-normal">
            {name ? `Hi ${name}. ` : ""}Your {month} budget
          </h1>
          <p aria-live="polite" className="mt-4">
            <span className="block text-7xl leading-[0.9] font-extrabold tracking-[-0.045em] sm:text-8xl md:text-7xl lg:text-8xl">
              {dollars(Math.abs(room.left))}
            </span>
            <span className="mt-3 block text-2xl font-extrabold tracking-[-0.04em]">
              {room.left >= 0 ? "left to spend." : "over budget."}{" "}
              <span className={room.color}>{room.message}</span>
            </span>
          </p>
          <p className="text-haze mt-3 text-lg">
            {room.left >= 0
              ? `That's ${dollars(room.perDay)} a day for the next ${daysLeft} days.`
              : `Drop a splurge or trim something else to get back under.`}
          </p>
          <div className="mt-8">
            <Splurges selected={room.selected} onChange={room.setSelected} />
          </div>
          <p className="meta text-haze mt-6">Sample data</p>
        </div>

        <BudgetRoom added={room.added} highlight={highlight} />

        {/* Listed top to bottom in the same order as the stack. */}
        <ul
          className="md:col-span-2 lg:col-span-1"
          onMouseLeave={() => setHighlight(null)}
        >
          {[...byCategory].reverse().map((c) => (
            <li key={c.category} className="border-ink-line border-b">
              <button
                type="button"
                aria-pressed={highlight === c.category}
                onMouseEnter={() => setHighlight(c.category)}
                onClick={() => setHighlight(c.category)}
                className="aria-pressed:text-signal flex min-h-13 w-full items-center justify-between gap-3 text-left text-lg font-bold"
              >
                {c.category}
                <span className="font-mono text-base font-normal">
                  {dollars(c.amount)}{" "}
                  <span className="text-haze inline-block w-9 text-right">
                    {percent(c.share)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="slab paper flex-1">
        <div className="wrap pt-14 pb-32 lg:pt-20 lg:pb-24">
          <dl className="grid gap-8 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="text-stone mt-1 text-lg">{f.label}</dt>
                <dd className="text-signal-deep text-5xl font-extrabold tracking-[-0.045em] lg:text-6xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <section>
              <div className="mb-3 flex items-end justify-between gap-4">
                <h2 className="text-3xl">Latest purchases</h2>
                <Link to="/spending" className="text-link">
                  See all
                </Link>
              </div>
              <DayList expenses={recent} />
            </section>
            <section className="bg-signal self-start rounded-[2rem] p-7 sm:p-9">
              <h2 className="text-4xl">Stuck on something?</h2>
              <form onSubmit={askCoach} className="mt-6">
                <label htmlFor="question" className="field-label">
                  Ask the coach
                </label>
                <input
                  id="question"
                  className="field"
                  placeholder="How do I start saving?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <button type="submit" className="btn btn-ink mt-3">
                  Ask
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
