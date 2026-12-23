import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { useBudget } from "../lib/budgetContext";
import { monthName } from "../lib/dates";
import { money } from "../lib/format";
import { sum } from "../lib/summary";
import CardFace from "./CardFace";

/** Cards overlap like in a wallet. Pick one to bring it to the front. */
export default function Wallet({ onAdd }: { onAdd?: () => void }) {
  const { cards, monthExpenses, isCurrent, month } = useBudget();
  const [picked, setPicked] = useState<string | null>(null);

  if (cards.length === 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="border-edge hover:bg-soft grid aspect-[1.6] w-full max-w-88 place-content-center justify-items-center gap-2 rounded-2xl border-2 border-dashed font-semibold"
      >
        <LuPlus size={28} aria-hidden />
        Add your first card
      </button>
    );
  }

  const front = cards.find((c) => c.id === picked) ?? cards[cards.length - 1];
  const stack = [...cards.filter((c) => c !== front), front];
  const spent = sum(
    monthExpenses.filter((e) => e.cardId === front.id).map((e) => e.price),
  );

  return (
    <div className="w-full max-w-88">
      <ul>
        {stack.map((card, i) => (
          <li
            key={card.id}
            className={i > 0 ? "relative -mt-[45%]" : "relative"}
          >
            <button
              type="button"
              aria-pressed={card === front}
              aria-label={`${card.name}, ${card.network} ending ${card.last4}`}
              onClick={() => setPicked(card.id)}
              className="block w-full rounded-2xl transition-transform hover:-translate-y-1"
            >
              <CardFace card={card} />
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-4 flex justify-between gap-4">
        <span className="text-muted">
          On {front.name} {isCurrent ? "this month" : `in ${monthName(month)}`}
        </span>
        <strong className="tabular-nums">{money(spent)}</strong>
      </p>
    </div>
  );
}
