import { type FormEvent, useState } from "react";
import { LuPlus } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import AddCard from "../components/AddCard";
import AffordCheck from "../components/AffordCheck";
import Bills from "../components/Bills";
import CategoryLimits from "../components/CategoryLimits";
import MonthsChart from "../components/charts/MonthsChart";
import DayList from "../components/DayList";
import Goals from "../components/Goals";
import MonthPicker from "../components/MonthPicker";
import SpendingPie from "../components/SpendingPie";
import Wallet from "../components/Wallet";
import Welcome from "../components/Welcome";
import { useBudget } from "../lib/budgetContext";
import { daysIn, monthName } from "../lib/dates";
import { dollars } from "../lib/format";
import { getUser } from "../lib/session";

function PanelTop({
  title,
  to,
  link,
}: {
  title: string;
  to: string;
  link: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-xl">{title}</h2>
      <Link to={to} className="text-link flex min-h-11 items-center text-sm">
        {link}
      </Link>
    </div>
  );
}

export default function Overview() {
  const budget = useBudget();
  const [addingCard, setAddingCard] = useState(false);
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();
  const user = getUser();
  const name = budget.prefs.name || user?.full_name || user?.username;
  const { safe, spent, billsDue, budgetLimit, isCurrent } = budget;
  const month = monthName(budget.month);
  const width = (value: number) =>
    `${Math.min(100, (value / Math.max(budgetLimit, spent + billsDue, 1)) * 100)}%`;

  const askCoach = (e: FormEvent) => {
    e.preventDefault();
    navigate("/coach", { state: { question } });
  };

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl">
          {name ? `Hi, ${name.split(" ")[0]}` : "Your overview"}
        </h1>
        <MonthPicker />
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        {budgetLimit === 0 ? (
          <Welcome />
        ) : (
          <section className="bg-panel text-on-panel flex flex-col justify-between gap-10 rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <h2 className="text-lg tracking-normal">
                {safe < 0
                  ? "Over budget by"
                  : isCurrent
                    ? `Safe to spend in ${month}`
                    : `Left over from ${month}`}
              </h2>
              <p
                aria-live="polite"
                className="mt-2 text-6xl leading-none font-bold tracking-tighter sm:text-8xl"
              >
                {dollars(Math.abs(safe))}
              </p>
              <p className="mt-4 max-w-md text-lg">
                {!isCurrent
                  ? `Measured against your budget today of ${dollars(budgetLimit)}.`
                  : safe >= 0
                    ? `That's ${dollars(budget.perDay)} a day until ${month} ${daysIn(budget.month)}, with your bills already set aside.`
                    : "Trim a purchase or raise your budget to get back on track."}
              </p>
            </div>
            <div>
              <div
                aria-hidden
                className="flex h-4 gap-0.5 overflow-hidden rounded-full bg-black/25"
              >
                <span className="bg-on-panel" style={{ width: width(spent) }} />
                <span
                  className="bg-on-panel opacity-50"
                  style={{ width: width(billsDue) }}
                />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Spent", spent],
                  ["Bills to come", billsDue],
                  ["Budget", budgetLimit],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm">{label}</dt>
                    <dd className="text-xl font-bold sm:text-2xl">
                      {dollars(value as number)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <section className="card lg:col-span-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl">Your cards</h2>
            <button
              type="button"
              className="btn btn-soft px-4 text-sm"
              onClick={() => setAddingCard(true)}
            >
              <LuPlus size={18} aria-hidden />
              Add card
            </button>
          </div>
          <div className="flex justify-center">
            <Wallet onAdd={() => setAddingCard(true)} />
          </div>
        </section>

        <section className="card flex flex-col lg:col-span-7">
          <SpendingPie />
        </section>
        <section className="card lg:col-span-5">
          <PanelTop title="Recent purchases" to="/spending" link="See all" />
          {budget.monthExpenses.length ? (
            <DayList expenses={budget.monthExpenses.slice(-6).reverse()} />
          ) : (
            <p className="text-muted">
              Nothing {isCurrent ? "yet this month" : `in ${month}`}.
            </p>
          )}
        </section>

        <section className="card lg:col-span-4">
          <PanelTop
            title={isCurrent ? "Coming up" : "Bills"}
            to="/plan"
            link="All bills"
          />
          <Bills />
        </section>
        <section className="card lg:col-span-4">
          <PanelTop title="Saving for" to="/plan" link="Edit goals" />
          <Goals />
        </section>
        <section className="card lg:col-span-4">
          <PanelTop title="Limits" to="/plan" link="Edit limits" />
          <CategoryLimits />
        </section>

        <section className="card lg:col-span-7">
          <PanelTop title="Last six months" to="/trends" link="See trends" />
          <MonthsChart />
        </section>
        <div className="grid gap-4 lg:col-span-5">
          {isCurrent && (
            <section className="card">
              <AffordCheck />
            </section>
          )}
          <section className="bg-soft self-start rounded-3xl p-5 sm:p-6">
            <h2 className="text-xl">Ask the coach</h2>
            <form onSubmit={askCoach} className="mt-3 flex gap-2">
              <input
                className="field"
                aria-label="Your question"
                placeholder="How do I start saving?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button type="submit" className="btn btn-brand min-h-12">
                Ask
              </button>
            </form>
          </section>
        </div>
      </div>
      <p className="text-muted mt-6 text-sm">
        {budget.mode === "account" ? (
          "Saved to your account."
        ) : (
          <>
            You're trying the demo with sample data.{" "}
            <Link to="/signup" className="text-link">
              Create an account
            </Link>{" "}
            to keep a budget of your own.
          </>
        )}
      </p>
      {addingCard && <AddCard onClose={() => setAddingCard(false)} />}
    </>
  );
}
