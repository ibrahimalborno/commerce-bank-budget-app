import { useState } from "react";
import { LuCheck, LuPencil } from "react-icons/lu";
import { type Bill, inDateOrder } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { monthOf } from "../lib/dates";
import { dollars, shortDate } from "../lib/format";
import BillForm from "./BillForm";

/** Ticking a bill records it as a purchase. Unticking takes it back out. */
export default function Bills({ editable }: { editable?: boolean }) {
  const { cards, expenses, isCurrent, month, monthBills, today, update } =
    useBudget();
  const [editing, setEditing] = useState<Bill | null>(null);

  const toggle = (bill: (typeof monthBills)[number]) =>
    update({
      expenses: bill.paid
        ? expenses.filter(
            (e) => e.billId !== bill.id || monthOf(e.date) !== month,
          )
        : inDateOrder([
            ...expenses,
            {
              id: crypto.randomUUID(),
              seller: bill.name,
              price: bill.amount,
              category: bill.category,
              date: isCurrent ? today : bill.due,
              cardId: cards[0]?.id ?? null,
              billId: bill.id,
            },
          ]),
    });

  if (monthBills.length === 0) {
    return (
      <p className="text-muted py-3">
        {isCurrent
          ? "No bills yet. Add rent, phone or anything that repeats."
          : "You had no bills set up this month."}
      </p>
    );
  }

  return (
    <>
      <ul className="divide-line divide-y">
        {monthBills.map((bill) => (
          <li key={bill.id} className="flex items-center gap-1">
            <label className="flex min-h-15 min-w-0 flex-1 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="peer sr-only"
                aria-label={`${bill.name} paid`}
                checked={bill.paid}
                onChange={() => toggle(bill)}
              />
              <span className="border-edge peer-checked:border-brand peer-checked:bg-brand text-surface peer-checked:text-on-brand peer-focus-visible:outline-brand grid size-7 shrink-0 place-items-center rounded-full border-2 outline-offset-2 peer-focus-visible:outline-3">
                <LuCheck size={16} strokeWidth={3} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">
                  {bill.name}
                </span>
                <span
                  className={`text-sm ${!bill.paid && bill.due < today ? "text-alert" : "text-muted"}`}
                >
                  {bill.paid
                    ? "Paid"
                    : `${bill.due < today ? "Was due" : "Due"} ${shortDate(bill.due)}`}
                </span>
              </span>
              <span className="font-semibold tabular-nums">
                {dollars(bill.amount)}
              </span>
            </label>
            {editable && (
              <button
                type="button"
                className="icon-btn text-muted -mr-2"
                aria-label={`Change ${bill.name}`}
                onClick={() => setEditing(bill)}
              >
                <LuPencil size={17} aria-hidden />
              </button>
            )}
          </li>
        ))}
      </ul>
      {editing && <BillForm bill={editing} onClose={() => setEditing(null)} />}
    </>
  );
}
