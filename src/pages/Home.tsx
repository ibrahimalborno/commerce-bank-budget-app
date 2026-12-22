import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import BudgetRoom from "../components/BudgetRoom";
import CategoryTrends from "../components/charts/CategoryTrends";
import SpendingExplorer from "../components/SpendingExplorer";
import Splurges from "../components/Splurges";
import { dollars } from "../lib/format";
import { useRoom } from "../lib/useRoom";

export default function Home() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const room = useRoom();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/signup", { state: { email } });
  };

  return (
    <>
      <section className="wrap grid items-center gap-10 pt-14 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-6 lg:pb-28">
        <div>
          <h1 className="text-6xl leading-[0.88] tracking-[-0.065em] sm:text-8xl">
            Go ahead, spend <span className="text-signal">some.</span>
          </h1>
          <p className="text-haze mt-7 max-w-md text-xl">
            Your spending stacks up from the floor. The space above it is yours.
            See if a purchase fits before you make it.
          </p>
          <div className="mt-8 max-w-lg">
            <Splurges selected={room.selected} onChange={room.setSelected} />
          </div>
        </div>
        <div>
          <BudgetRoom added={room.added} />
          <p
            aria-live="polite"
            className="mt-4 text-center text-2xl font-extrabold tracking-[-0.04em]"
          >
            {room.left >= 0
              ? `${dollars(room.left)} left.`
              : `${dollars(-room.left)} over.`}{" "}
            <span className={room.color}>{room.message}</span>
          </p>
          <p className="meta text-haze mt-2 text-center">Sample budget</p>
        </div>
      </section>

      <section id="spending" className="slab paper">
        <div className="wrap py-16 pb-28 lg:py-24 lg:pb-36">
          <h2 className="display max-w-3xl">Find the charge that got away.</h2>
          <p className="text-stone mt-5 mb-12 max-w-xl text-xl">
            Search it, filter it, sort it. This is the real screen with sample
            purchases, so have a go.
          </p>
          <SpendingExplorer limit={5} />
        </div>
      </section>

      <section id="trends" className="slab bg-signal text-ink">
        <div className="wrap py-16 pb-28 lg:py-24 lg:pb-36">
          <h2 className="display max-w-3xl">Catch a habit while it's small.</h2>
          <div className="bg-paper mt-12 rounded-[2rem] p-6 sm:p-10">
            <CategoryTrends />
          </div>
        </div>
      </section>

      <section id="coach" className="slab bg-ink-2">
        <div className="wrap grid gap-12 py-16 pb-28 lg:grid-cols-2 lg:py-24 lg:pb-36">
          <div>
            <h2 className="display">Ask the money coach.</h2>
            <p className="text-haze mt-5 max-w-md text-xl">
              Plain answers about budgeting, saving, banking and bonds, from
              Google's Gemini. It won't talk about anything else.
            </p>
          </div>
          <figure>
            <figcaption className="text-haze mb-4">
              Example conversation
            </figcaption>
            <div className="flex flex-col gap-3 text-lg">
              <p className="bg-signal text-ink max-w-[85%] self-end rounded-3xl px-5 py-3">
                What is the 50/30/20 rule?
              </p>
              <p className="bg-paper text-ink max-w-[90%] self-start rounded-3xl px-5 py-3">
                It's a simple way to split the money you take home. About 50%
                goes to needs like rent and groceries. About 30% goes to wants,
                like eating out. The last 20% goes to savings and paying off
                debt.
              </p>
            </div>
          </figure>
        </div>
      </section>

      <section className="slab paper">
        <div className="wrap grid items-end gap-8 py-16 pb-28 lg:grid-cols-2 lg:py-24 lg:pb-36">
          <h2 className="display">Make some room.</h2>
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
              <button type="submit" className="btn btn-ink">
                Create account
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
