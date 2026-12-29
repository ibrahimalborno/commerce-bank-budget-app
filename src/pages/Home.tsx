import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import AddCard from "../components/AddCard";
import AffordGame from "../components/AffordGame";
import Bills from "../components/Bills";
import MonthsChart from "../components/charts/MonthsChart";
import CategoryIcon from "../components/CategoryIcon";
import Goals from "../components/Goals";
import MonthReplay from "../components/MonthReplay";
import Questions from "../components/Questions";
import Wallet from "../components/Wallet";
import { useTitle } from "../lib/useTitle";
import type { Category } from "../data/budget";

/** How names look in a bank's file, and where the import puts them. */
const imported: [string, Category][] = [
  ["HY-VEE KANSAS CITY MO", "Food"],
  ["SHELL OIL 5744", "Transport"],
  ["NETFLIX.COM", "Entertainment"],
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [addingCard, setAddingCard] = useState(false);
  const navigate = useNavigate();
  useTitle();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/signup", { state: { email } });
  };

  return (
    <>
      <section id="spending">
        <div className="bg-panel text-on-panel mx-2 rounded-[2rem] px-5 pt-12 pb-64 text-center sm:mx-4 sm:rounded-[2.5rem] lg:pt-14 lg:pb-68">
          <h1 className="mx-auto max-w-5xl text-5xl leading-[1.02] tracking-tighter sm:text-7xl lg:text-[5.25rem]">
            See where your <span className="text-panel-accent">money goes</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg sm:text-xl">
            Add your purchases, cards and bills, and see what's safe to spend
            for the rest of the month.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/signup"
              className="btn bg-on-panel text-panel min-h-13 px-7 text-lg hover:opacity-90"
            >
              Get started
            </Link>
            <Link
              to="/overview"
              className="btn border-on-panel min-h-13 border-2 px-7 text-lg hover:bg-black/15"
            >
              Try the demo
            </Link>
          </div>
        </div>
        <div className="wrap -mt-54 lg:-mt-58">
          <MonthReplay />
          <p className="text-muted mt-6 text-center text-sm">
            A sample month, played one purchase at a time.
          </p>
        </div>
      </section>

      <section className="wrap py-20 lg:py-32">
        <AffordGame />
      </section>

      <section id="cards" className="bg-soft">
        <div className="wrap grid items-center gap-12 py-16 md:grid-cols-2 lg:py-24">
          <div className="flex justify-center">
            <Wallet onAdd={() => setAddingCard(true)} />
          </div>
          <div>
            <h2 className="text-4xl tracking-tighter sm:text-6xl">
              See what goes on each card
            </h2>
            <p className="mt-5 max-w-md text-xl">
              Tap a card to see what you put on it. Adding one takes a name and
              four digits, never the full number.
            </p>
            <button
              type="button"
              className="btn btn-brand mt-7 min-h-13 px-7 text-lg"
              onClick={() => setAddingCard(true)}
            >
              Add a card
            </button>
          </div>
        </div>
      </section>

      <section id="plan" className="wrap py-20 lg:py-28">
        <h2 className="mb-10 max-w-3xl text-4xl tracking-tighter sm:text-6xl">
          Set money aside before you spend it
        </h2>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="card lg:col-span-5">
            <h3 className="mb-2 text-xl">Tick off a bill</h3>
            <Bills />
          </div>
          <div className="card lg:col-span-7">
            <h3 className="mb-4 text-xl">Put a little away</h3>
            <Goals />
          </div>
          <div id="trends" className="card lg:col-span-7">
            <h3 className="mb-4 text-xl">Compare your months</h3>
            <MonthsChart />
          </div>
          <div
            id="import"
            className="bg-panel text-on-panel flex flex-col justify-between gap-8 rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="text-3xl">Skip the typing</h3>
              <p className="mt-3 text-lg">
                Download a CSV file from your bank and drop in months of
                purchases at once, already sorted.
              </p>
            </div>
            <ul className="text-ink space-y-2">
              {imported.map(([bankName, category]) => (
                <li
                  key={bankName}
                  className="bg-surface flex items-center gap-3 rounded-2xl p-2 pr-4"
                >
                  <CategoryIcon category={category} />
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {bankName}
                  </span>
                  <span className="font-semibold">{category}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Questions />

      <section className="bg-panel text-on-panel mx-2 mb-2 rounded-[2rem] sm:mx-4 sm:mb-4 sm:rounded-[2.5rem]">
        <div className="wrap py-16 text-center lg:py-24">
          <h2 className="text-5xl tracking-tighter sm:text-7xl">
            Start with this month
          </h2>
          <form onSubmit={handleSubmit} className="mx-auto mt-9 max-w-xl">
            <label htmlFor="start-email" className="field-label">
              Your email
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="start-email"
                type="email"
                autoComplete="email"
                required
                className="field min-h-13"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="btn bg-on-panel text-panel min-h-13 px-7 hover:opacity-90"
              >
                Create account
              </button>
            </div>
          </form>
        </div>
      </section>
      {addingCard && <AddCard onClose={() => setAddingCard(false)} />}
    </>
  );
}
