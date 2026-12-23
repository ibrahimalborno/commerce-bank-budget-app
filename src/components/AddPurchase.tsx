import { type FormEvent, useState } from "react";
import { type Category, categories, isoDay, today } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import Modal from "./Modal";

export default function AddPurchase({ onClose }: { onClose: () => void }) {
  const { cards, expenses, update } = useBudget();
  const [seller, setSeller] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [cardId, setCardId] = useState(cards[0]?.id ?? "");
  const [date, setDate] = useState(today);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const purchase = {
      id: crypto.randomUUID(),
      seller: seller.trim(),
      price: Number(price),
      category,
      cardId: cardId || null,
      date,
    };
    update(
      {
        expenses: [...expenses, purchase].sort((a, b) =>
          a.date.localeCompare(b.date),
        ),
      },
      `Added ${purchase.seller}`,
    );
    onClose();
  };

  return (
    <Modal title="Add a purchase" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="purchase-seller" className="field-label">
            Where
          </label>
          <input
            id="purchase-seller"
            className="field"
            placeholder="Corner Market"
            maxLength={40}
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
              min={isoDay(1)}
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
        <button type="submit" className="btn btn-brand w-full">
          Add purchase
        </button>
      </form>
    </Modal>
  );
}
