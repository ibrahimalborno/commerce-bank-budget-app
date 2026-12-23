import { LuCheck } from "react-icons/lu";
import { type Bill, today } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { dollars, shortDate } from "../lib/format";

/** Ticking a bill records it as a purchase. Unticking takes it back out. */
export default function Bills() {
  const { bills, cards, expenses, isPaid, update } = useBudget();

  const toggle = (bill: Bill) =>
    update({
      expenses: isPaid(bill.id)
        ? expenses.filter((e) => e.billId !== bill.id)
        : [
            ...expenses,
            {
              id: crypto.randomUUID(),
              seller: bill.name,
              price: bill.amount,
              category: bill.category,
              date: today,
              cardId: cards[0]?.id ?? null,
              billId: bill.id,
            },
          ],
    });

  return (
    <ul className="divide-line divide-y">
      {bills.map((bill) => {
        const paid = isPaid(bill.id);
        return (
          <li key={bill.id}>
            <label className="flex min-h-15 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="peer sr-only"
                aria-label={`${bill.name} paid`}
                checked={paid}
                onChange={() => toggle(bill)}
              />
              <span className="border-edge peer-checked:border-brand peer-checked:bg-brand text-surface peer-checked:text-on-brand peer-focus-visible:outline-brand grid size-7 shrink-0 place-items-center rounded-full border-2 outline-offset-2 peer-focus-visible:outline-3">
                <LuCheck size={16} strokeWidth={3} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{bill.name}</span>
                <span className="text-muted text-sm">
                  {paid ? "Paid" : `Due ${shortDate(bill.due)}`}
                </span>
              </span>
              <span className="font-semibold tabular-nums">
                {dollars(bill.amount)}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
