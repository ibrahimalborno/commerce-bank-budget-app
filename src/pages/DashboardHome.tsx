import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BudgetGauge from "../components/BudgetGauge";
import CategoryBars from "../components/CategoryBars";
import ExpenseList from "../components/ExpenseList";
import PageHeader from "../components/PageHeader";
import {
  budgetLimit,
  expenses,
  month,
  previousMonth,
  previousSpent,
  savedSoFar,
  spent,
  year,
} from "../data/budget";
import { dollars } from "../lib/format";
import { getUser } from "../lib/session";

const recent = expenses.slice(-5).reverse();

export default function DashboardHome() {
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();
  const user = getUser();
  const name = user?.username || user?.full_name;
  const change = spent - previousSpent;

  const askTeacher = (e: FormEvent) => {
    e.preventDefault();
    navigate("/ai-teacher", { state: { question } });
  };

  return (
    <>
      <PageHeader
        title={name ? `Welcome back, ${name}` : "Welcome back"}
        sample
      >
        Your budget for {month} {year}
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-5">
        <section
          aria-label="Budget status"
          className="bg-mint grid place-items-center rounded-2xl p-6 sm:p-8 lg:col-span-3"
        >
          <BudgetGauge spent={spent} limit={budgetLimit} />
        </section>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          <section className="panel flex flex-col justify-center">
            <h2 className="text-body text-base font-semibold tracking-normal">
              Saved so far
            </h2>
            <p className="mt-1 text-4xl font-bold">{dollars(savedSoFar)}</p>
          </section>
          <section className="panel flex flex-col justify-center">
            <h2 className="text-body text-base font-semibold tracking-normal">
              Spent in {month}
            </h2>
            <p className="mt-1 text-4xl font-bold">{dollars(spent)}</p>
            <p className="text-body mt-1">
              {dollars(Math.abs(change))} {change >= 0 ? "more" : "less"} than{" "}
              {previousMonth}
            </p>
          </section>
        </div>

        <section className="panel lg:col-span-3">
          <div className="mb-2 flex items-center justify-between gap-4">
            <h2 className="text-xl">Recent expenses</h2>
            <Link
              to="/expensetable"
              className="text-link flex min-h-11 items-center"
            >
              See all
            </Link>
          </div>
          <ExpenseList expenses={recent} />
        </section>

        <section className="panel lg:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-xl">Where it went</h2>
            <Link
              to="/spending-breakdown"
              className="text-link flex min-h-11 items-center"
            >
              Reports
            </Link>
          </div>
          <CategoryBars />
        </section>

        <section className="panel flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5">
          <img
            src="/robothead.png"
            alt=""
            className="hidden h-20 w-auto sm:block"
          />
          <form onSubmit={askTeacher} className="flex-1">
            <label htmlFor="question" className="mb-2 block text-xl font-bold">
              Ask the AI Teacher
            </label>
            <div className="flex gap-2">
              <input
                id="question"
                className="field"
                placeholder="How do I start saving?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button type="submit" className="btn btn-ink">
                Ask
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
