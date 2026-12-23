import { type FormEvent, useState } from "react";
import { type Bill, type Category, categories } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { monthOf } from "../lib/dates";
import Modal from "./Modal";

/** Adds a bill, or changes the one given. */
export default function BillForm({
  bill,
  onClose,
}: {
  bill?: Bill;
  onClose: () => void;
}) {
  const { bills, today, update } = useBudget();
  const [name, setName] = useState(bill?.name ?? "");
  const [amount, setAmount] = useState(bill ? String(bill.amount) : "");
  const [dueDay, setDueDay] = useState(bill ? String(bill.dueDay) : "");
  const [category, setCategory] = useState<Category>(
    bill?.category ?? "Utilities",
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Bill = {
      id: bill?.id ?? crypto.randomUUID(),
      name: name.trim(),
      amount: Number(amount),
      dueDay: Number(dueDay),
      category,
      since: bill?.since ?? monthOf(today),
    };
    update(
      {
        bills: bill
          ? bills.map((b) => (b.id === bill.id ? next : b))
          : [...bills, next],
      },
      `${bill ? "Changed" : "Added"} ${next.name}`,
    );
    onClose();
  };

  const remove = () => {
    if (!bill) return;
    update(
      { bills: bills.filter((b) => b.id !== bill.id) },
      `Removed ${bill.name}`,
    );
    onClose();
  };

  return (
    <Modal title={bill ? "Change bill" : "Add a bill"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="bill-name" className="field-label">
            Name
          </label>
          <input
            id="bill-name"
            className="field"
            placeholder="Internet"
            maxLength={30}
            pattern=".*\S.*"
            title="Give the bill a name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="bill-amount" className="field-label">
              Amount ($)
            </label>
            <input
              id="bill-amount"
              type="number"
              inputMode="decimal"
              min="0.01"
              max="1000000"
              step="0.01"
              className="field"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="bill-day" className="field-label">
              Due day
            </label>
            <input
              id="bill-day"
              type="number"
              inputMode="numeric"
              min="1"
              max="31"
              className="field"
              required
              aria-describedby="bill-day-help"
              value={dueDay}
              onChange={(e) => setDueDay(e.target.value)}
            />
          </div>
        </div>
        <p id="bill-day-help" className="text-muted text-sm">
          It repeats on this day every month. In shorter months, day 31 means
          the last day.
        </p>
        <div>
          <label htmlFor="bill-category" className="field-label">
            Category
          </label>
          <select
            id="bill-category"
            className="field"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          {bill && (
            <button type="button" className="btn btn-line" onClick={remove}>
              Remove
            </button>
          )}
          <button type="submit" className="btn btn-brand flex-1">
            {bill ? "Save bill" : "Add bill"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
