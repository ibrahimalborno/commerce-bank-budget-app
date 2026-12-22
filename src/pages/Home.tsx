import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BudgetGauge from "../components/BudgetGauge";
import ExpenseList from "../components/ExpenseList";
import TrendChart from "../components/charts/TrendChart";
import { budgetLimit, expenses, spent } from "../data/budget";

const latest = expenses.slice(-3).reverse();

export default function Home() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/signup", { state: { email } });
  };

  return (
    <>
      <section className="bg-mint overflow-hidden">
        <div className="wrap grid items-center gap-12 pt-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="lg:pt-10 lg:pb-24">
            <h1 className="text-5xl leading-[1.02] font-extrabold sm:text-6xl">
              Know what you have left to spend
            </h1>
            <p className="mt-5 max-w-lg text-lg">
              Mint Condition puts your budget, your expenses and an AI money
              teacher in one place.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 max-w-lg">
              <label htmlFor="start-email" className="field-label">
                Your email
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="start-email"
                  type="email"
                  autoComplete="email"
                  required
                  className="field"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-ink">
                  Create account
                </button>
              </div>
            </form>
          </div>

          <figure className="border-ink mx-auto w-full max-w-md self-end rounded-t-[2rem] border-8 border-b-0 bg-white">
            <figcaption className="sr-only">
              Preview of the dashboard with sample data
            </figcaption>
            <p className="px-6 pt-5 pb-1 text-xl font-bold">June budget</p>
            <div className="bg-mint mx-4 mt-3 rounded-2xl px-4 pt-6 pb-5">
              <BudgetGauge spent={spent} limit={budgetLimit} />
            </div>
            <div className="px-6 pt-3">
              <ExpenseList expenses={latest} />
            </div>
          </figure>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h2 className="text-3xl sm:text-4xl">
            See which habits are changing
          </h2>
          <p className="text-body mt-4 max-w-md text-lg">
            Reports track your categories month by month, so a jump in shopping
            stands out before it becomes a pattern.
          </p>
          <Link
            to="/ServiceBudget"
            className="text-link mt-5 inline-flex min-h-11 items-center"
          >
            Explore the charts
          </Link>
        </div>
        <div className="panel">
          <h3 className="mb-3 text-lg">Example: spending by month</h3>
          <TrendChart />
        </div>
      </section>

      <section className="bg-ground">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[auto_1fr] lg:py-20">
          <img src="/robothead.png" alt="" className="mx-auto h-48 w-auto" />
          <div>
            <h2 className="text-3xl sm:text-4xl">
              Ask the AI Teacher anything about money
            </h2>
            <p className="text-body mt-4 max-w-xl text-lg">
              Get short, plain answers on budgeting, saving, banking and bonds.
            </p>
            <Link
              to="/servicesAI"
              className="text-link mt-5 inline-flex min-h-11 items-center"
            >
              Meet the AI Teacher
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
