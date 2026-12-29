import { type FormEvent, useState } from "react";
import {
  type Category,
  type Expense,
  categories,
  inDateOrder,
} from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import Modal from "./Modal";

/** Adds a purchase, or changes the one given. */
export default function PurchaseForm({
  expense,
  onClose,
}: {
  expense?: Expense;
  onClose: () => void;
}) {
  const { cards, expenses, today, update } = useBudget();
  const [seller, setSeller] = useState(expense?.seller ?? "");
  const [price, setPrice] = useState(expense ? String(expense.price) : "");
  const [category, setCategory] = useState<Category>(
    expense?.category ?? "Food",
  );
  const [cardId, setCardId] = useState(
    expense ? (expense.cardId ?? "") : (cards[0]?.id ?? ""),
  );
  const [date, setDate] = useState(expense?.date ?? today);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const purchase: Expense = {
      ...expense,
      id: expense?.id ?? crypto.randomUUID(),
      seller: seller.trim(),
      price: Number(price),
      category,
      cardId: cardId || null,
      date,
    };
    update(
      {
        expenses: inDateOrder(
          expense
            ? expenses.map((e) => (e.id === expense.id ? purchase : e))
            : [...expenses, purchase],
        ),
      },
      `${expense ? "Changed" : "Added"} ${purchase.seller}`,
    );
    onClose();
  };

  const remove = () => {
    if (!expense) return;
    update(
      { expenses: expenses.filter((e) => e.id !== expense.id) },
      `Removed ${expense.seller}`,
    );
    onClose();
  };

  return (
    <Modal
      title={expense ? "Change purchase" : "Add a purchase"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="purchase-seller" className="field-label">
            Where
          </label>
          <input
            id="purchase-seller"
            className="field"
            placeholder="Corner Market"
            maxLength={60}
            pattern=".*\S.*"
            title="Say where you bought it"
            required
            value={seller}
            onChange={(e) => setSeller(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="purchase-price" className="field-label">
              Amount ($)
            </label>
            <input
              id="purchase-price"
              type="number"
              inputMode="decimal"
              min="0.01"
              max="1000000"
              step="0.01"
              className="field"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="purchase-date" className="field-label">
              Date
            </label>
            <input
              id="purchase-date"
              type="date"
              max={today}
              className="field"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="purchase-category" className="field-label">
              Category
            </label>
            <select
              id="purchase-category"
              className="field"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="purchase-card" className="field-label">
              Paid with
            </label>
            <select
              id="purchase-card"
              className="field"
              value={cardId}
              onChange={(e) => setCardId(e.target.value)}
            >
              {cards.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
              <option value="">Cash or other</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          {expense && (
            <button type="button" className="btn btn-line" onClick={remove}>
              Remove
            </button>
          )}
          <button type="submit" className="btn btn-brand flex-1">
            {expense ? "Save purchase" : "Add purchase"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
