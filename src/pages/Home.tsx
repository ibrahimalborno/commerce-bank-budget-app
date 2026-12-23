import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AddCard from "../components/AddCard";
import MonthsChart from "../components/charts/MonthsChart";
import SpendingExplorer from "../components/SpendingExplorer";
import SpendingPie from "../components/SpendingPie";
import Wallet from "../components/Wallet";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";

export default function Home() {
  const { safe } = useBudget();
  const [email, setEmail] = useState("");
  const [addingCard, setAddingCard] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/signup", { state: { email } });
  };

  return (
    <>
      <section className="wrap grid items-center gap-10 pt-8 pb-16 lg:grid-cols-[1fr_1.15fr] lg:pt-12 lg:pb-24">
        <div>
          <h1 className="text-5xl leading-[1.02] tracking-tighter sm:text-7xl">
            See where your money goes.
          </h1>
          <p className="text-muted mt-6 max-w-md text-xl">
            Your cards, purchases, bills and savings on one page, with a clear
            answer to what's safe to spend.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="btn btn-brand min-h-13 px-7 text-lg">
              Get started
            </Link>
            <Link to="/overview" className="btn btn-line min-h-13 px-7 text-lg">
              Try the demo
            </Link>
          </div>
        </div>
        <div className="bg-panel rounded-[2rem] p-3 sm:p-6">
          <p className="text-on-panel flex items-baseline justify-between gap-4 px-3 pt-2 pb-4 sm:px-1 sm:pt-0">
            <span className="text-lg font-semibold">Safe to spend</span>
            <span className="text-4xl font-bold tracking-tight">
              {dollars(safe)}
            </span>
          </p>
          <div className="card">
            <SpendingPie />
          </div>
        </div>
      </section>

      <section id="cards" className="bg-soft">
        <div className="wrap grid items-center gap-12 py-16 md:grid-cols-2 lg:py-24">
          <div className="flex justify-center md:order-last">
            <Wallet onAdd={() => setAddingCard(true)} />
          </div>
          <div>
            <h2 className="text-4xl tracking-tight sm:text-5xl">
              All your cards, one wallet
            </h2>
            <p className="mt-5 max-w-md text-xl">
              Add a card with a name and its last four digits. Then see what you
              put on each one.
            </p>
            <button
              type="button"
              className="btn btn-brand mt-7"
              onClick={() => setAddingCard(true)}
            >
              Try adding a card
            </button>
          </div>
        </div>
      </section>

      <section id="spending" className="wrap py-16 lg:py-24">
        <h2 className="mb-8 max-w-2xl text-4xl tracking-tight sm:text-5xl">
          Find any purchase in seconds
        </h2>
        <div className="card">
          <SpendingExplorer limit={5} />
        </div>
      </section>

      <section id="trends" className="bg-surface">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24">
          <div>
            <h2 className="text-4xl tracking-tight sm:text-5xl">
              Spot a habit while it's small
            </h2>
            <p className="text-muted mt-5 text-xl">
              Compare months, check each category, and open any day to see what
              you bought.
            </p>
          </div>
          <div>
            <MonthsChart />
          </div>
        </div>
      </section>

      <section id="coach" className="wrap py-16 lg:py-24">
        <div className="bg-panel text-on-panel grid gap-10 rounded-[2rem] p-7 sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl tracking-tight sm:text-5xl">
              Ask the money coach
            </h2>
            <p className="mt-5 max-w-md text-xl">
              Plain answers about budgeting, saving, banking and bonds, from
              Google's Gemini.
            </p>
          </div>
          <figure>
            <div className="text-ink flex flex-col gap-3 text-lg">
              <p className="bg-soft max-w-[85%] self-end rounded-3xl px-5 py-3">
                What is the 50/30/20 rule?
              </p>
              <p className="bg-surface max-w-[92%] self-start rounded-3xl px-5 py-3">
                About 50% of your pay goes to needs like rent, 30% to wants like
                eating out, and 20% to savings and paying off debt.
              </p>
            </div>
            <figcaption className="mt-4 text-sm">
              Example conversation
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap grid items-end gap-8 pb-20 lg:grid-cols-2 lg:pb-28">
        <h2 className="text-4xl tracking-tight sm:text-5xl">
          Start your budget today
        </h2>
        <form onSubmit={handleSubmit}>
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
            <button type="submit" className="btn btn-brand min-h-12">
              Create account
            </button>
          </div>
        </form>
      </section>
      {addingCard && <AddCard onClose={() => setAddingCard(false)} />}
    </>
  );
}
