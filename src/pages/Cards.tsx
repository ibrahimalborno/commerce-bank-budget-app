import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import AddCard from "../components/AddCard";
import CardFace from "../components/CardFace";
import DayList from "../components/DayList";
import MonthPicker from "../components/MonthPicker";
import PageTop from "../components/PageTop";
import type { PayCard } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { monthName } from "../lib/dates";
import { money } from "../lib/format";
import { sum } from "../lib/summary";

export default function Cards() {
  const { cards, expenses, isCurrent, month, monthExpenses, update } =
    useBudget();
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const card = cards.find((c) => c.id === picked) ?? cards[0];
  const rows = card
    ? monthExpenses.filter((e) => e.cardId === card.id).reverse()
    : [];

  const remove = (gone: PayCard) =>
    update(
      {
        cards: cards.filter((c) => c.id !== gone.id),
        // The purchases still happened, so keep them without a card.
        expenses: expenses.map((e) =>
          e.cardId === gone.id ? { ...e, cardId: null } : e,
        ),
      },
      `Removed ${gone.name}`,
    );

  return (
    <>
      <PageTop
        title="Cards"
        action={
          <div className="flex flex-wrap gap-2">
            <MonthPicker />
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => setAdding(true)}
            >
              <LuPlus size={20} aria-hidden />
              Add card
            </button>
          </div>
        }
      >
        Add the cards you pay with to see what goes on each one.
      </PageTop>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={c === card}
              aria-label={`${c.name}, ${c.network} ending ${c.last4}`}
              onClick={() => setPicked(c.id)}
              className="aria-pressed:outline-brand block w-full rounded-2xl outline-offset-3 aria-pressed:outline-3"
            >
              <CardFace card={c} />
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="border-edge hover:bg-soft grid aspect-[1.6] w-full place-content-center justify-items-center gap-2 rounded-2xl border-2 border-dashed font-semibold"
          >
            <LuPlus size={28} aria-hidden />
            Add a card
          </button>
        </li>
      </ul>

      {card && (
        <section className="card mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl">{card.name}</h2>
              <p className="text-muted mt-1">
                {money(sum(rows.map((e) => e.price)))} on {rows.length}{" "}
                {rows.length === 1 ? "purchase" : "purchases"}{" "}
                {isCurrent ? "this month" : `in ${monthName(month)}`}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => remove(card)}
            >
              Remove card
            </button>
          </div>
          {rows.length ? (
            <DayList expenses={rows} />
          ) : (
            <p className="text-muted">
              Nothing on this card{" "}
              {isCurrent
                ? "yet. Pick it when you add a purchase."
                : "that month."}
            </p>
          )}
        </section>
      )}
      {adding && <AddCard onClose={() => setAdding(false)} />}
    </>
  );
}
